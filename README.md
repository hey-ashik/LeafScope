# Image-Based Plant Disease Detection (LeafScope)

A local full-stack implementation of the mother paper:

> **Mohanty, S. P., Hughes, D. P., & Salathé, M. (2016).** *Using Deep Learning for Image-Based Plant Disease Detection.* Frontiers in Plant Science, 7:1419. (`Reference/fpls-07-01419.pdf`)

Uses the lightweight **GoogLeNet (Inception v1, ~5.6M parameters)** architecture trained on the Kaggle **`emmarex/plantdisease`** dataset (15 Bell Pepper, Potato, and Tomato classes), served locally via **Flask** and **Next.js**.

## Project Structure

```text
Image-Based/
├── Reference/                  # Mother paper (fpls-07-01419.pdf)
├── ml/
│   ├── train_colab.ipynb       # Google Colab GPU notebook (Kaggle download + GoogLeNet training)
│   ├── train.py                # Standalone CLI training script
│   └── requirements.txt
├── backend/
│   ├── app.py                  # Flask inference API (port 8000)
│   ├── disease_info.py         # Agronomic metadata for all 15 classes
│   ├── classes.json            # Class labels (overwritten by trained bundle)
│   ├── model_meta.json         # Model metadata & metrics
│   ├── requirements.txt
│   ├── .env.example
│   └── README.md
└── frontend/                   # Next.js App Router + TypeScript + Tailwind CSS (port 3000)
    ├── src/app/                # /, /guide, /history
    ├── src/components/
    └── src/data/diseases.ts
```

## Quick Start

### 1. Train GoogLeNet on Google Colab
1. Open [ml/train_colab.ipynb](ml/train_colab.ipynb) in Google Colab and switch runtime to **T4 GPU**.
2. Add your Kaggle API token to **Colab Secrets** as `KAGGLE_API_TOKEN` (or paste it when prompted).
3. Run all cells — the notebook downloads `emmarex/plantdisease` via `kagglehub`, trains GoogLeNet with the paper's exact hyperparameters (`SGD`, `lr=0.005`, `momentum=0.9`, `weight_decay=0.0005`, `batch_size=24`, `StepLR`, auxiliary classifiers, `256×256` images, `80-20` split), plots curves + confusion matrix, and downloads **`plantdisease_model_bundle.zip`**.
4. Extract these 3 files into `backend/`:
   - `googlenet_plantdisease.pth`
   - `classes.json`
   - `model_meta.json`

### 2. Run the Local Flask Backend (Port 8000)
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Verify at `http://127.0.0.1:8000/health`.

### 3. Run the Local Next.js Frontend (Port 3000)
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.
