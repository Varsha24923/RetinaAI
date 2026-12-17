
from pathlib import Path
import io

import torch
import torch.nn as nn
from PIL import Image, UnidentifiedImageError
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from torchvision.models import efficientnet_b0
from torchvision import transforms


# Initialize API
app = FastAPI(
    title="RetinaAI API",
    description="AI-assisted diabetic retinopathy classification research prototype",
    version="1.0.0"
)


# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


# Device configuration
device = torch.device("cpu")

# Model configuration
classes = [
    "No DR",
    "Mild",
    "Moderate",
    "Severe",
    "Proliferative DR"
]

# Reliable model path
BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "efficientnet_class_weighted.pth"

# Maximum upload size: 10 MB
MAX_FILE_SIZE = 10 * 1024 * 1024


# Recreate trained model architecture
model = efficientnet_b0(weights=None)

model.classifier[1] = nn.Linear(
    model.classifier[1].in_features,
    len(classes)
)

# Load trained weights
if not MODEL_PATH.exists():
    raise FileNotFoundError(
        f"Model checkpoint not found: {MODEL_PATH}"
    )

checkpoint = torch.load(
    MODEL_PATH,
    map_location=device,
    weights_only=True
)

model.load_state_dict(checkpoint)
model.to(device)
model.eval()

print("RetinaAI model loaded successfully!")


# Image preprocessing
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    )
])


# Home endpoint
@app.get("/")
def home():
    return {
        "message": "Welcome to RetinaAI API",
        "status": "Running"
    }


# Health endpoint
@app.get("/health")
def health():
    return {
        "status": "healthy",
        "model_loaded": True,
        "device": str(device)
    }


# Prediction endpoint
@app.post("/predict")
async def predict(file: UploadFile = File(...)):

    if file.content_type not in [
        "image/jpeg",
        "image/png"
    ]:
        raise HTTPException(
            status_code=415,
            detail="Please upload a JPG or PNG image."
        )

    contents = await file.read(MAX_FILE_SIZE + 1)

    if len(contents) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="Image size must not exceed 10 MB."
        )

    try:
        image = Image.open(io.BytesIO(contents))

        if image.format not in ["JPEG", "PNG"]:
            raise HTTPException(
                status_code=415,
                detail="Only JPG and PNG images are supported."
            )

        image = image.convert("RGB")

    except UnidentifiedImageError:
        raise HTTPException(
            status_code=400,
            detail="Invalid image file."
        )

    except OSError:
        raise HTTPException(
            status_code=400,
            detail="Unable to read the uploaded image."
        )

    image_tensor = transform(image).unsqueeze(0).to(device)

    with torch.inference_mode():
        outputs = model(image_tensor)
        probabilities = torch.softmax(outputs, dim=1)

        confidence, predicted = torch.max(
            probabilities,
            dim=1
        )

    predicted_class = classes[predicted.item()]

    return {
        "prediction": predicted_class,
        "confidence": round(confidence.item() * 100, 2),
        "disclaimer": (
            "Research prototype only. Not a medical diagnosis."
        )
    }
