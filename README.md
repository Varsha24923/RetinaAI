# RetinaAI

### Semi-Supervised Learning Framework for Diabetic Retinopathy Detection

![Python](https://img.shields.io/badge/Python-3.11-blue?logo=python&logoColor=white)
![PyTorch](https://img.shields.io/badge/PyTorch-Deep%20Learning-ee4c2c?logo=pytorch&logoColor=white)
![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=black)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-Build%20Tool-646CFF?logo=vite&logoColor=white)

RetinaAI is a deep learning research project that explores the use of supervised and semi-supervised learning techniques to classify diabetic retinopathy from retinal images.

The project uses **EfficientNet-B0** as its backbone and compares multiple learning approaches, including Class-Weighted Training and Mean Teacher-based semi-supervised learning.

It also includes a web application built with React and FastAPI, allowing users to upload retinal images and view model predictions.

---
## System Architecture

See [ARCHITECTURE.md](ARCHITECTURE.md) for the complete system workflow and architecture diagram.

## Project Overview

Diabetic retinopathy is an eye condition associated with diabetes that can lead to vision impairment if not detected early.

RetinaAI explores how deep learning can assist in classifying retinal images into five diabetic retinopathy severity levels.

## Application Preview

Explore the RetinaAI web application through the screenshots below.

### Homepage
![RetinaAI Homepage](screenshorts/homepage.png)

### Project Overview
![Project Overview](screenshorts/project-overview.png)

### Model Analysis
![Model Analysis](screenshorts/model-analysis.png)

### Image Upload
![Image Upload](screenshorts/image-upload.png)

### Prediction Result
![Prediction Result](screenshorts/prediction-result.png)

**Key objectives:**
- Develop a deep learning image classification model.
- Explore semi-supervised learning using labelled and unlabelled images.
- Compare different training strategies.
- Build a web interface for image upload and model inference.

## Classification Categories

The model predicts one of five classes:

| Class | Description |
|---|---|
| 0 | No DR |
| 1 | Mild |
| 2 | Moderate |
| 3 | Severe |
| 4 | Proliferative DR |

## Model Performance

The following table presents the validation accuracy obtained during experimentation.

| Model | Validation Accuracy |
|---|---:|
| Baseline EfficientNet-B0 | 75.72% |
| Class-Weighted EfficientNet-B0 | **77.35%** |
| Fine-Tuned EfficientNet-B0 | 73.12% |
| Mean Teacher | 74.35% |
| Confidence-Based Mean Teacher | 72.44% |

**Best-performing model:** Class-Weighted EfficientNet-B0, with 77.35% validation accuracy.

These results are from the project's validation experiments and should not be interpreted as independent test-set or clinical performance.

## Technology Stack

**Machine Learning**
- Python
- PyTorch
- Torchvision
- EfficientNet-B0
- NumPy
- Scikit-learn

**Backend**
- FastAPI
- Uvicorn
- Pillow

**Frontend**
- React
- Vite
- JavaScript
- CSS

**Development Tools**
- Jupyter Notebook
- Visual Studio Code
- Git and GitHub

## Dataset

This project uses the **APTOS 2019 Blindness Detection Dataset**.

- Total labelled training images: 3,662
- Image format: Retinal images
- Image preprocessing: Resizing to 224 × 224 pixels, normalization and augmentation during training.
- Dataset split: 80% training and 20% validation.
- Semi-supervised training split: 2,050 labelled images and 879 unlabelled images.

The dataset is not included in this repository. Users must obtain it separately from the original dataset source and comply with its terms of use.

## Project Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Image Upload]
    C --> D[FastAPI Backend]
    D --> E[Image Preprocessing]
    E --> F[EfficientNet-B0]
    F --> G[DR Classification]
    G --> H[Prediction and Confidence]
    H --> B
```

## Project Structure

```text
RetinaAI/
│
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   └── efficientnet_class_weighted.pth
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── index.html
│
├── README.md
└── .gitignore
```

## Running the Project Locally

### 1. Clone the Repository

```bash
git clone https://github.com/Varsha24923/RetinaAI.git
cd RetinaAI
```

### 2. Start the Backend

Open a terminal:

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

The backend will run at:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

Make sure the trained model checkpoint, `efficientnet_class_weighted.pth`, is present inside the backend directory.

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend welcome message |
| GET | `/health` | Checks backend and model status |
| POST | `/predict` | Accepts an image and returns a prediction |

Example prediction response:

```json
{
  "prediction": "No DR",
  "confidence": 99.03,
  "disclaimer": "Research prototype only. Not a medical diagnosis."
}
```

## Key Features

- Five-class diabetic retinopathy classification.
- EfficientNet-B0-based image classification.
- Comparison of supervised and semi-supervised learning approaches.
- Confidence-based prediction output.
- React-based image upload interface.
- FastAPI-powered prediction service.
- Image preprocessing and validation.

## Limitations

- The model is a research prototype and is not intended for clinical use.
- Validation accuracy does not establish real-world diagnostic performance.
- Prediction confidence is not equivalent to model accuracy.
- Further evaluation using independent datasets and clinical validation is required.

## Future Improvements

- Evaluate performance on independent datasets.
- Improve minority-class classification.
- Explore additional semi-supervised learning techniques.
- Add model explainability using Grad-CAM.
- Deploy the application for public demonstration.

## Disclaimer

**RetinaAI is an academic research prototype. It is not a medical device and must not be used for diagnosis, treatment decisions or medical advice. Always consult a qualified healthcare professional for medical concerns.**

---

### Author

**Varsha S**

GitHub: [@Varsha24923](https://github.com/Varsha24923)

If you find this project interesting, feel free to explore the repository!
