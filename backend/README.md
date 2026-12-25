# PlantDisease Flask API Backend

Local inference server using **Flask** + **PyTorch GoogLeNet (Inception v1)**.

## Setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

## Add Trained Model Files

After running `ml/train_colab.ipynb` in Google Colab, download `plantdisease_model_bundle.zip` and extract into `backend/`:
- `googlenet_plantdisease.pth`
- `classes.json`
- `model_meta.json`

## Run Locally

```bash
python app.py
```

The API listens on `http://127.0.0.1:8000`:
- `GET /health` — Server status, model metadata, and validation metrics
- `GET /classes` — List of supported plant disease classes and agronomy details
- `POST /predict` — Upload a leaf image (`multipart/form-data`, field `file`)
