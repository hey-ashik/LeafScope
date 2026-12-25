"""
Plant Disease Detection — Flask Inference Backend (GoogLeNet / PyTorch)
Based on Mohanty, Hughes & Salathe (2016), Front. Plant Sci. 7:1419.
Runs locally on http://127.0.0.1:8000 by default.
"""

from __future__ import annotations

import io
import json
import logging
import os
import time
from pathlib import Path
from typing import Any

import numpy as np
from flask import Flask, jsonify, request
from flask_cors import CORS
from PIL import Image, ImageOps, UnidentifiedImageError

from disease_info import DISEASE_INFO, get_disease_info

logging.basicConfig(level=logging.INFO, format="%(asctime)s | %(levelname)s | %(message)s")
logger = logging.getLogger("plantdisease-flask")

BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = Path(os.getenv("MODEL_PATH", str(BASE_DIR / "googlenet_plantdisease.pth")))
CLASSES_PATH = Path(os.getenv("CLASSES_PATH", str(BASE_DIR / "classes.json")))
META_PATH = Path(os.getenv("META_PATH", str(BASE_DIR / "model_meta.json")))
MAX_UPLOAD_MB = float(os.getenv("MAX_UPLOAD_MB", "15"))
MAX_UPLOAD_BYTES = int(MAX_UPLOAD_MB * 1024 * 1024)
ALLOWED_ORIGINS = [
    origin.strip()
    for origin in os.getenv("ALLOWED_ORIGINS", "*").split(",")
    if origin.strip()
]

ALLOWED_CONTENT_TYPES = {
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
    "image/bmp",
}

DEFAULT_MEAN = [0.485, 0.456, 0.406]
DEFAULT_STD = [0.229, 0.224, 0.225]

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = MAX_UPLOAD_BYTES
CORS(app, resources={r"/*": {"origins": "*" if "*" in ALLOWED_ORIGINS else ALLOWED_ORIGINS}})

state: dict[str, Any] = {
    "model": None,
    "device": None,
    "model_loaded": False,
    "model_exists": False,
    "load_error": None,
    "classes": [],
    "img_size": 256,
    "dataset_mode": "color",
    "mean": DEFAULT_MEAN,
    "std": DEFAULT_STD,
    "meta": {},
}


def load_artifacts() -> None:
    """Load classes.json, model_meta.json, and googlenet_plantdisease.pth once at startup."""
    if CLASSES_PATH.exists():
        with open(CLASSES_PATH, "r", encoding="utf-8") as f:
            state["classes"] = json.load(f)
    else:
        state["classes"] = sorted(DISEASE_INFO.keys())

    if META_PATH.exists():
        try:
            with open(META_PATH, "r", encoding="utf-8") as f:
                meta = json.load(f)
            state["meta"] = meta
            if isinstance(meta.get("img_size"), int):
                state["img_size"] = meta["img_size"]
            if isinstance(meta.get("classes"), list) and meta["classes"]:
                state["classes"] = meta["classes"]
            if meta.get("dataset_mode") in ("color", "grayscale"):
                state["dataset_mode"] = meta["dataset_mode"]
            if isinstance(meta.get("mean"), list) and len(meta["mean"]) == 3:
                state["mean"] = meta["mean"]
            if isinstance(meta.get("std"), list) and len(meta["std"]) == 3:
                state["std"] = meta["std"]
        except Exception as exc:
            logger.warning("Failed to parse model_meta.json: %s", exc)

    state["model_exists"] = MODEL_PATH.exists()
    if not state["model_exists"]:
        msg = (
            f"Model file not found at '{MODEL_PATH.name}'. "
            "Train your GoogLeNet model using ml/train_colab.ipynb on Google Colab, "
            "download plantdisease_model_bundle.zip, and extract googlenet_plantdisease.pth, "
            "classes.json, and model_meta.json into backend/."
        )
        state["model"] = None
        state["model_loaded"] = False
        state["load_error"] = msg
        logger.warning(msg)
        return

    try:
        import torch
        import torch.nn as nn
        from torchvision import models

        device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        num_classes = len(state["classes"])
        logger.info(
            "Loading GoogLeNet from %s (PyTorch %s, device=%s, classes=%d)...",
            MODEL_PATH,
            torch.__version__,
            device,
            num_classes,
        )

        checkpoint = torch.load(MODEL_PATH, map_location=device, weights_only=True)
        has_aux = any(k.startswith("aux1.") or k.startswith("aux2.") for k in checkpoint.keys())

        model = models.googlenet(
            weights=None,
            aux_logits=has_aux,
            init_weights=False,
            transform_input=True,
        )
        model.fc = nn.Linear(model.fc.in_features, num_classes)
        if has_aux:
            if model.aux1 is not None:
                model.aux1.fc2 = nn.Linear(model.aux1.fc2.in_features, num_classes)
            if model.aux2 is not None:
                model.aux2.fc2 = nn.Linear(model.aux2.fc2.in_features, num_classes)

        model.load_state_dict(checkpoint)
        model.to(device)
        model.eval()

        # Warm-up forward pass
        with torch.no_grad():
            dummy = torch.zeros(1, 3, state["img_size"], state["img_size"], device=device)
            _ = model(dummy)

        state["model"] = model
        state["device"] = device
        state["model_loaded"] = True
        state["load_error"] = None
        logger.info(
            "GoogLeNet loaded successfully! Classes=%d | img_size=%d | mode=%s",
            num_classes,
            state["img_size"],
            state["dataset_mode"],
        )
    except Exception as exc:
        msg = f"Failed to load model '{MODEL_PATH.name}': {exc}"
        state["model"] = None
        state["model_loaded"] = False
        state["load_error"] = msg
        logger.exception(msg)


def preprocess_image(image_bytes: bytes, img_size: int) -> tuple[np.ndarray, dict[str, int]]:
    """Decode bytes, fix EXIF rotation, convert to RGB (or 3ch grayscale), resize & normalize."""
    try:
        with Image.open(io.BytesIO(image_bytes)) as raw:
            raw.load()
            fixed = ImageOps.exif_transpose(raw)
            rgb = fixed.convert("RGB")
            orig_size = {"width": rgb.width, "height": rgb.height}
            if state["dataset_mode"] == "grayscale":
                rgb = rgb.convert("L").convert("RGB")
            resized = rgb.resize((img_size, img_size), Image.Resampling.BILINEAR)
    except (UnidentifiedImageError, OSError) as exc:
        raise ValueError(
            "Invalid image file. Please upload a valid JPG, PNG, WEBP, or BMP photo."
        ) from exc

    arr = np.asarray(resized, dtype=np.float32) / 255.0
    mean = np.asarray(state["mean"], dtype=np.float32)
    std = np.asarray(state["std"], dtype=np.float32)
    arr = (arr - mean) / std
    # HWC -> NCHW
    arr = np.transpose(arr, (2, 0, 1))
    batch = np.expand_dims(arr, axis=0)
    return batch, orig_size


@app.get("/")
def root():
    status = "ready" if state["model_loaded"] else ("model_error" if state["model_exists"] else "model_missing")
    return jsonify(
        {
            "service": "PlantDisease GoogLeNet Flask API",
            "status": status,
            "model_loaded": state["model_loaded"],
            "model_exists": state["model_exists"],
            "endpoints": {
                "health": "/health",
                "classes": "/classes",
                "predict": "/predict",
            },
        }
    )


@app.get("/health")
def health():
    meta = state["meta"]
    status = "ok" if state["model_loaded"] else ("model_error" if state["model_exists"] else "model_missing")
    return jsonify(
        {
            "status": status,
            "model_loaded": state["model_loaded"],
            "model_exists": state["model_exists"],
            "load_error": state["load_error"],
            "model_name": meta.get("model_name", "PlantDisease-GoogLeNet-TL-Color"),
            "architecture": meta.get("architecture", "GoogLeNet (Inception v1)"),
            "framework": meta.get("framework", "pytorch"),
            "dataset": meta.get("dataset", "emmarex/plantdisease"),
            "dataset_mode": state["dataset_mode"],
            "img_size": state["img_size"],
            "num_classes": len(state["classes"]),
            "classes": state["classes"],
            "parameters": meta.get("parameters"),
            "val_accuracy": meta.get("val_accuracy"),
            "macro_precision": meta.get("macro_precision"),
            "macro_recall": meta.get("macro_recall"),
            "macro_f1": meta.get("macro_f1"),
            "total_images": meta.get("total_images"),
            "trained_at": meta.get("trained_at"),
        }
    )


@app.get("/classes")
def list_classes():
    items = [
        {"label": cls, **get_disease_info(cls)}
        for cls in state["classes"]
    ]
    return jsonify({"count": len(items), "classes": items})


@app.post("/predict")
def predict():
    if not state["model_loaded"] or state["model"] is None:
        return (
            jsonify(
                {
                    "detail": state["load_error"]
                    or "Model is not loaded yet. Place googlenet_plantdisease.pth in backend/ and restart."
                }
            ),
            503,
        )

    if "file" not in request.files:
        return jsonify({"detail": "No image file provided. Send multipart/form-data with field 'file'."}), 400

    file = request.files["file"]
    if not file or file.filename == "":
        return jsonify({"detail": "Uploaded file is empty."}), 400

    content_type = (file.mimetype or "").lower()
    if content_type and content_type not in ALLOWED_CONTENT_TYPES:
        return (
            jsonify(
                {
                    "detail": f"Unsupported file type '{content_type}'. Upload JPG, PNG, WEBP, or BMP."
                }
            ),
            400,
        )

    image_bytes = file.read()
    if not image_bytes:
        return jsonify({"detail": "Uploaded file is empty."}), 400
    if len(image_bytes) > MAX_UPLOAD_BYTES:
        return (
            jsonify({"detail": f"Image exceeds the {MAX_UPLOAD_MB:.0f} MB upload limit."}),
            413,
        )

    try:
        batch, orig_size = preprocess_image(image_bytes, state["img_size"])
    except ValueError as exc:
        return jsonify({"detail": str(exc)}), 400

    import torch

    tensor = torch.from_numpy(batch).to(state["device"])
    start = time.perf_counter()
    with torch.no_grad():
        logits = state["model"](tensor)
        probs_tensor = torch.softmax(logits, dim=1)[0]
    inference_ms = round((time.perf_counter() - start) * 1000, 1)

    probs = probs_tensor.cpu().numpy()
    classes: list[str] = state["classes"]
    if len(classes) != len(probs):
        return (
            jsonify(
                {
                    "detail": (
                        f"Class count mismatch: classes.json has {len(classes)} labels, "
                        f"model returned {len(probs)} outputs."
                    )
                }
            ),
            500,
        )

    pred_idx = int(np.argmax(probs))
    predicted_class = classes[pred_idx]
    confidence = round(float(probs[pred_idx]) * 100, 2)
    logger.info(
        "PREDICT | file=%s | class=%s | confidence=%.2f%% | time=%.1fms",
        file.filename or "uploaded_leaf",
        predicted_class,
        confidence,
        inference_ms,
    )

    all_scores = sorted(
        [
            {
                "label": cls,
                "short_name": get_disease_info(cls)["short_name"],
                "crop": get_disease_info(cls)["crop"],
                "probability": round(float(p) * 100, 2),
                "severity": get_disease_info(cls)["severity"],
            }
            for cls, p in zip(classes, probs)
        ],
        key=lambda item: item["probability"],
        reverse=True,
    )

    info = get_disease_info(predicted_class)
    return jsonify(
        {
            "prediction": predicted_class,
            "confidence": confidence,
            "low_confidence": confidence < 60.0,
            "scores": all_scores[:5],
            "all_scores": all_scores,
            "details": info,
            "meta": {
                "filename": file.filename or "uploaded_leaf",
                "original_size": orig_size,
                "model_input_size": state["img_size"],
                "inference_ms": inference_ms,
                "architecture": state["meta"].get("architecture", "GoogLeNet (Inception v1)"),
                "val_accuracy": state["meta"].get("val_accuracy"),
            },
        }
    )


load_artifacts()

if __name__ == "__main__":
    port = int(os.getenv("PORT", "8001"))
    host = os.getenv("HOST", "0.0.0.0")
    logger.info("Starting Flask server on http://%s:%d", host, port)
    app.run(host=host, port=port, debug=False)
