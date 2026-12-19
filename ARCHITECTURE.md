
# RetinaAI – System Architecture

## End-to-End Workflow

```mermaid
flowchart TD
    A["APTOS 2019 Dataset<br/>3,662 Retinal Images"] --> B["Image Preprocessing<br/>Resize 224×224 · Normalize"]
    
    B --> C["Dataset Split<br/>Labeled · Unlabeled · Validation"]
    
    C --> D["EfficientNet-B0 Backbone"]

    D --> E["Supervised Learning"]
    D --> F["Semi-Supervised Learning"]

    E --> E1["Baseline Model"]
    E --> E2["Class-Weighted Model"]
    E --> E3["Fine-Tuned Model"]

    F --> F1["Mean Teacher"]
    F --> F2["Confidence-Based Mean Teacher"]

    E1 --> G["Model Evaluation"]
    E2 --> G
    E3 --> G
    F1 --> G
    F2 --> G

    G --> H["Selected Class-Weighted Model<br/>77.35% Validation Accuracy"]

    H --> I["FastAPI Backend"]
    J["React + Vite Frontend"] --> I

    K["User Uploads Retinal Image"] --> J
    I --> L["Image Preprocessing & Prediction"]
    L --> M["Five-Class DR Classification<br/>Confidence Score"]
    M --> J

    style A fill:#30205f,color:#fff,stroke:#a78bfa
    style D fill:#30205f,color:#fff,stroke:#a78bfa
    style H fill:#433078,color:#fff,stroke:#c4a5ff
    style I fill:#174b48,color:#fff,stroke:#5eead4
    style J fill:#174b48,color:#fff,stroke:#5eead4
    style M fill:#30205f,color:#fff,stroke:#a78bfa
```

## Technology Stack

- **Dataset:** APTOS 2019
- **Deep Learning:** PyTorch, EfficientNet-B0
- **Backend:** Python, FastAPI
- **Frontend:** React, Vite
- **Model Evaluation:** Accuracy, Macro F1-score, Weighted F1-score

## Model Selection

The Class-Weighted EfficientNet-B0 achieved the highest validation accuracy among the evaluated models at **77.35%**.

## Important Note

RetinaAI is a research prototype intended for educational and experimental purposes. It is not a medical diagnostic tool.
