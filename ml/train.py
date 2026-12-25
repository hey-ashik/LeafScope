"""
Image-Based Plant Disease Detection — GoogLeNet (Inception v1) Training Script
Based on: Mohanty, Hughes & Salathe (2016), Front. Plant Sci. 7:1419
Dataset:    kagglehub "emmarex/plantdisease" (PlantVillage subset, 15 classes)

Usage (local GPU or CPU):
    python ml/train.py --epochs 30 --batch-size 24 --lr 0.005 --mode color --split 0.8
"""

from __future__ import annotations

import argparse
import json
import os
import random
import shutil
import time
import zipfile
from datetime import datetime, timezone
from pathlib import Path

import matplotlib.pyplot as plt
import numpy as np
import seaborn as sns
import torch
import torch.nn as nn
from PIL import Image
from sklearn.metrics import (
    classification_report,
    confusion_matrix,
    f1_score,
    precision_score,
    recall_score,
)
from sklearn.model_selection import train_test_split
from torch.utils.data import DataLoader, Dataset
from torchvision import models, transforms
from tqdm import tqdm


IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".bmp", ".webp"}
IMAGENET_MEAN = [0.485, 0.456, 0.406]
IMAGENET_STD = [0.229, 0.224, 0.225]


def seed_everything(seed: int = 42) -> None:
    random.seed(seed)
    np.random.seed(seed)
    torch.manual_seed(seed)
    torch.cuda.manual_seed_all(seed)


def find_image_root(base_dir: Path) -> Path:
    """
    Locate the folder whose direct subdirectories are the class folders.
    Handles nested archives like <root>/PlantVillage/<class>/*.jpg.
    """
    candidates: list[tuple[int, Path]] = []
    for root, dirs, files in os.walk(base_dir):
        root_path = Path(root)
        # Skip hidden folders
        dirs[:] = [d for d in dirs if not d.startswith(".")]
        class_dirs_with_images = 0
        for d in dirs:
            d_path = root_path / d
            if any(
                f.is_file() and f.suffix.lower() in IMAGE_EXTS
                for f in d_path.iterdir()
            ):
                class_dirs_with_images += 1
        if class_dirs_with_images >= 2:
            candidates.append((class_dirs_with_images, root_path))

    if not candidates:
        raise FileNotFoundError(
            f"Could not find class directories containing images under: {base_dir}"
        )
    # Pick the directory with the most class subdirectories (and shallowest on tie)
    candidates.sort(key=lambda item: (-item[0], len(item[1].parts)))
    return candidates[0][1]


def collect_samples(data_root: Path) -> tuple[list[Path], list[int], list[str]]:
    class_names = sorted(
        d.name
        for d in data_root.iterdir()
        if d.is_dir() and not d.name.startswith(".")
        and any(f.is_file() and f.suffix.lower() in IMAGE_EXTS for f in d.iterdir())
    )
    class_to_idx = {name: idx for idx, name in enumerate(class_names)}

    paths: list[Path] = []
    labels: list[int] = []
    for cls in class_names:
        cls_dir = data_root / cls
        for f in sorted(cls_dir.iterdir()):
            if f.is_file() and f.suffix.lower() in IMAGE_EXTS:
                paths.append(f)
                labels.append(class_to_idx[cls])
    return paths, labels, class_names


class PlantLeafDataset(Dataset):
    def __init__(self, paths: list[Path], labels: list[int], transform=None):
        self.paths = paths
        self.labels = labels
        self.transform = transform

    def __len__(self) -> int:
        return len(self.paths)

    def __getitem__(self, idx: int):
        img = Image.open(self.paths[idx]).convert("RGB")
        if self.transform is not None:
            img = self.transform(img)
        return img, self.labels[idx]


def build_transforms(img_size: int = 256, mode: str = "color"):
    gray_step = [transforms.Grayscale(num_output_channels=3)] if mode == "grayscale" else []

    train_tf = transforms.Compose(
        [
            transforms.Resize((img_size, img_size)),
            *gray_step,
            transforms.RandomHorizontalFlip(p=0.5),
            transforms.RandomRotation(degrees=15),
            transforms.ToTensor(),
            transforms.Normalize(mean=IMAGENET_MEAN, std=IMAGENET_STD),
        ]
    )
    val_tf = transforms.Compose(
        [
            transforms.Resize((img_size, img_size)),
            *gray_step,
            transforms.ToTensor(),
            transforms.Normalize(mean=IMAGENET_MEAN, std=IMAGENET_STD),
        ]
    )
    return train_tf, val_tf


def build_googlenet(num_classes: int, transfer_learning: bool = True) -> nn.Module:
    """
    GoogLeNet (Inception v1) — ~5.6M parameters, 22 layers, 9 inception modules.
    Mirrors Mohanty et al. (2016): re-initializes main classifier (fc) and
    auxiliary classifiers (aux1, aux2) while fine-tuning all layers.
    """
    if transfer_learning:
        weights = models.GoogLeNet_Weights.IMAGENET1K_V1
        model = models.googlenet(weights=weights, aux_logits=True)
    else:
        model = models.googlenet(weights=None, aux_logits=True, init_weights=True)

    # Re-initialize loss3/classifier (main head)
    model.fc = nn.Linear(model.fc.in_features, num_classes)

    # Re-initialize loss1/classifier and loss2/classifier (auxiliary heads)
    if model.aux1 is not None:
        model.aux1.fc2 = nn.Linear(model.aux1.fc2.in_features, num_classes)
    if model.aux2 is not None:
        model.aux2.fc2 = nn.Linear(model.aux2.fc2.in_features, num_classes)

    return model


def download_dataset(dataset_slug: str = "emmarex/plantdisease") -> Path:
    import kagglehub

    path = Path(kagglehub.dataset_download(dataset_slug))
    print(f"Downloaded dataset to: {path}")
    return find_image_root(path)


def train_one_epoch(
    model: nn.Module,
    loader: DataLoader,
    criterion: nn.Module,
    optimizer: torch.optim.Optimizer,
    device: torch.device,
    scaler: torch.amp.GradScaler | None,
    use_amp: bool,
) -> tuple[float, float]:
    model.train()
    running_loss = 0.0
    correct = 0
    total = 0

    for images, targets in tqdm(loader, desc="Train", leave=False):
        images = images.to(device, non_blocking=True)
        targets = targets.to(device, non_blocking=True)
        optimizer.zero_grad(set_to_none=True)

        with torch.amp.autocast(device_type=device.type, enabled=use_amp):
            outputs = model(images)
            if isinstance(outputs, models.GoogLeNetOutputs):
                # Standard GoogLeNet loss weighting (Szegedy et al., 2015)
                loss = (
                    criterion(outputs.logits, targets)
                    + 0.3 * criterion(outputs.aux_logits2, targets)
                    + 0.3 * criterion(outputs.aux_logits1, targets)
                )
                logits = outputs.logits
            else:
                loss = criterion(outputs, targets)
                logits = outputs

        if scaler is not None and use_amp:
            scaler.scale(loss).backward()
            scaler.step(optimizer)
            scaler.update()
        else:
            loss.backward()
            optimizer.step()

        running_loss += loss.item() * targets.size(0)
        preds = logits.argmax(dim=1)
        correct += (preds == targets).sum().item()
        total += targets.size(0)

    return running_loss / total, correct / total


@torch.no_grad()
def evaluate(
    model: nn.Module,
    loader: DataLoader,
    criterion: nn.Module,
    device: torch.device,
) -> tuple[float, float, np.ndarray, np.ndarray]:
    model.eval()
    running_loss = 0.0
    all_preds: list[np.ndarray] = []
    all_targets: list[np.ndarray] = []

    for images, targets in tqdm(loader, desc="Eval ", leave=False):
        images = images.to(device, non_blocking=True)
        targets = targets.to(device, non_blocking=True)
        logits = model(images)
        loss = criterion(logits, targets)
        running_loss += loss.item() * targets.size(0)
        all_preds.append(logits.argmax(dim=1).cpu().numpy())
        all_targets.append(targets.cpu().numpy())

    y_pred = np.concatenate(all_preds)
    y_true = np.concatenate(all_targets)
    acc = float((y_pred == y_true).mean())
    return running_loss / len(y_true), acc, y_true, y_pred


def save_plots(history: dict, y_true: np.ndarray, y_pred: np.ndarray, class_names: list[str], out_dir: Path) -> None:
    epochs = range(1, len(history["train_loss"]) + 1)

    fig, axes = plt.subplots(1, 2, figsize=(13, 5))
    axes[0].plot(epochs, history["train_loss"], label="Train Loss", linewidth=2)
    axes[0].plot(epochs, history["val_loss"], label="Val Loss", linewidth=2)
    axes[0].set_title("Loss Progression")
    axes[0].set_xlabel("Epoch")
    axes[0].set_ylabel("Cross-Entropy Loss")
    axes[0].legend()
    axes[0].grid(alpha=0.3)

    axes[1].plot(epochs, history["train_acc"], label="Train Acc", linewidth=2)
    axes[1].plot(epochs, history["val_acc"], label="Val Acc", linewidth=2)
    axes[1].plot(epochs, history["val_f1"], label="Val Macro F1", linewidth=2, linestyle="--")
    axes[1].set_title("Accuracy & F1 Progression")
    axes[1].set_xlabel("Epoch")
    axes[1].set_ylabel("Score")
    axes[1].legend()
    axes[1].grid(alpha=0.3)

    plt.tight_layout()
    plt.savefig(out_dir / "training_curves.png", dpi=150)
    plt.close()

    cm = confusion_matrix(y_true, y_pred)
    plt.figure(figsize=(12, 10))
    sns.heatmap(
        cm,
        annot=True,
        fmt="d",
        cmap="Greens",
        xticklabels=class_names,
        yticklabels=class_names,
    )
    plt.title("Confusion Matrix — GoogLeNet (Validation Set)")
    plt.xlabel("Predicted")
    plt.ylabel("Actual")
    plt.xticks(rotation=45, ha="right", fontsize=8)
    plt.yticks(rotation=0, fontsize=8)
    plt.tight_layout()
    plt.savefig(out_dir / "confusion_matrix.png", dpi=150)
    plt.close()


def main() -> None:
    parser = argparse.ArgumentParser(description="Train GoogLeNet on PlantVillage (Mohanty et al. 2016)")
    parser.add_argument("--data-dir", type=str, default="", help="Optional local dataset path; downloads via kagglehub if omitted")
    parser.add_argument("--dataset-slug", type=str, default="emmarex/plantdisease")
    parser.add_argument("--out-dir", type=str, default="ml/outputs")
    parser.add_argument("--epochs", type=int, default=30)
    parser.add_argument("--batch-size", type=int, default=24, help="Paper default for GoogLeNet: 24")
    parser.add_argument("--img-size", type=int, default=256, help="Paper default: 256")
    parser.add_argument("--lr", type=float, default=0.005, help="Paper default: 0.005")
    parser.add_argument("--momentum", type=float, default=0.9, help="Paper default: 0.9")
    parser.add_argument("--weight-decay", type=float, default=0.0005, help="Paper default: 0.0005")
    parser.add_argument("--split", type=float, default=0.8, help="Train split ratio (e.g. 0.8 for 80-20)")
    parser.add_argument("--mode", choices=["color", "grayscale"], default="color")
    parser.add_argument("--scratch", action="store_true", help="Train from scratch instead of transfer learning")
    parser.add_argument("--seed", type=int, default=42)
    args = parser.parse_args()

    seed_everything(args.seed)
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    use_amp = device.type == "cuda"
    print(f"Device: {device} | AMP: {use_amp}")

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    data_root = find_image_root(Path(args.data_dir)) if args.data_dir else download_dataset(args.dataset_slug)
    print(f"Using image root: {data_root}")

    paths, labels, class_names = collect_samples(data_root)
    print(f"Found {len(paths):,} images across {len(class_names)} classes.")

    train_paths, val_paths, train_labels, val_labels = train_test_split(
        paths, labels, train_size=args.split, random_state=args.seed, stratify=labels
    )
    print(f"Split ({int(args.split*100)}-{int((1-args.split)*100)}): train={len(train_paths):,}, val={len(val_paths):,}")

    train_tf, val_tf = build_transforms(args.img_size, args.mode)
    train_ds = PlantLeafDataset(train_paths, train_labels, transform=train_tf)
    val_ds = PlantLeafDataset(val_paths, val_labels, transform=val_tf)

    num_workers = min(4, os.cpu_count() or 0)
    train_loader = DataLoader(train_ds, batch_size=args.batch_size, shuffle=True, num_workers=num_workers, pin_memory=use_amp)
    val_loader = DataLoader(val_ds, batch_size=args.batch_size, shuffle=False, num_workers=num_workers, pin_memory=use_amp)

    transfer = not args.scratch
    model = build_googlenet(num_classes=len(class_names), transfer_learning=transfer).to(device)
    total_params = sum(p.numel() for p in model.parameters())
    print(f"GoogLeNet parameters: {total_params:,} (~{total_params / 1e6:.2f}M)")

    criterion = nn.CrossEntropyLoss()
    optimizer = torch.optim.SGD(
        model.parameters(),
        lr=args.lr,
        momentum=args.momentum,
        weight_decay=args.weight_decay,
    )
    step_size = max(1, args.epochs // 3)
    scheduler = torch.optim.lr_scheduler.StepLR(optimizer, step_size=step_size, gamma=0.1)
    scaler = torch.amp.GradScaler("cuda", enabled=use_amp) if use_amp else None

    history = {"train_loss": [], "val_loss": [], "train_acc": [], "val_acc": [], "val_f1": []}
    best_f1 = -1.0
    best_model_path = out_dir / "googlenet_plantdisease.pth"

    t0 = time.time()
    for epoch in range(1, args.epochs + 1):
        tr_loss, tr_acc = train_one_epoch(model, train_loader, criterion, optimizer, device, scaler, use_amp)
        va_loss, va_acc, y_true, y_pred = evaluate(model, val_loader, criterion, device)
        va_f1 = float(f1_score(y_true, y_pred, average="macro"))
        scheduler.step()

        history["train_loss"].append(tr_loss)
        history["val_loss"].append(va_loss)
        history["train_acc"].append(tr_acc)
        history["val_acc"].append(va_acc)
        history["val_f1"].append(va_f1)

        lr_now = optimizer.param_groups[0]["lr"]
        print(
            f"Epoch {epoch:02d}/{args.epochs:02d} | lr={lr_now:.5f} | "
            f"train_loss={tr_loss:.4f} acc={tr_acc:.4f} | "
            f"val_loss={va_loss:.4f} acc={va_acc:.4f} f1={va_f1:.4f}"
        )

        if va_f1 > best_f1:
            best_f1 = va_f1
            torch.save(model.state_dict(), best_model_path)

    elapsed = round(time.time() - t0, 1)

    # Final evaluation on best checkpoint
    model.load_state_dict(torch.load(best_model_path, map_location=device))
    va_loss, va_acc, y_true, y_pred = evaluate(model, val_loader, criterion, device)
    macro_precision = float(precision_score(y_true, y_pred, average="macro"))
    macro_recall = float(recall_score(y_true, y_pred, average="macro"))
    macro_f1 = float(f1_score(y_true, y_pred, average="macro"))

    print("\n=== Final Validation Metrics (Best Checkpoint) ===")
    print(f"Overall Accuracy : {va_acc * 100:.2f}%")
    print(f"Macro Precision  : {macro_precision:.4f}")
    print(f"Macro Recall     : {macro_recall:.4f}")
    print(f"Macro F1 Score   : {macro_f1:.4f}")
    print(f"Training Time    : {elapsed:.1f}s")
    print("\n" + classification_report(y_true, y_pred, target_names=class_names, digits=4))

    save_plots(history, y_true, y_pred, class_names, out_dir)

    classes_path = out_dir / "classes.json"
    classes_path.write_text(json.dumps(class_names, indent=2), encoding="utf-8")

    meta = {
        "model_name": f"PlantDisease-GoogLeNet-{'TL' if transfer else 'Scratch'}-{args.mode.title()}",
        "architecture": "GoogLeNet (Inception v1)",
        "framework": "pytorch",
        "training_mechanism": "Transfer Learning (ImageNet1K)" if transfer else "Training from Scratch",
        "dataset": args.dataset_slug,
        "dataset_mode": args.mode,
        "split": f"{int(args.split * 100)}-{int((1 - args.split) * 100)}",
        "img_size": args.img_size,
        "num_classes": len(class_names),
        "classes": class_names,
        "total_images": len(paths),
        "train_images": len(train_paths),
        "val_images": len(val_paths),
        "parameters": total_params,
        "epochs": args.epochs,
        "batch_size": args.batch_size,
        "optimizer": "SGD",
        "lr": args.lr,
        "momentum": args.momentum,
        "weight_decay": args.weight_decay,
        "preprocessing": "imagenet_norm_rgb" if args.mode == "color" else "imagenet_norm_grayscale_3ch",
        "mean": IMAGENET_MEAN,
        "std": IMAGENET_STD,
        "val_accuracy": round(va_acc, 4),
        "macro_precision": round(macro_precision, 4),
        "macro_recall": round(macro_recall, 4),
        "macro_f1": round(macro_f1, 4),
        "training_seconds": elapsed,
        "trained_at": datetime.now(timezone.utc).isoformat(),
        "reference_paper": "Mohanty, Hughes & Salathe (2016), Front. Plant Sci. 7:1419",
    }
    meta_path = out_dir / "model_meta.json"
    meta_path.write_text(json.dumps(meta, indent=2), encoding="utf-8")

    bundle_path = out_dir / "plantdisease_model_bundle.zip"
    with zipfile.ZipFile(bundle_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.write(best_model_path, arcname="googlenet_plantdisease.pth")
        zf.write(classes_path, arcname="classes.json")
        zf.write(meta_path, arcname="model_meta.json")
        for plot_name in ("training_curves.png", "confusion_matrix.png"):
            p = out_dir / plot_name
            if p.exists():
                zf.write(p, arcname=plot_name)

    print(f"\nBundle created: {bundle_path}")


if __name__ == "__main__":
    main()
