
import { useState } from "react";
import retinaImage from "./assets/retina-sample.png/retina-sample.png.png";
import "./App.css";

function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleImageUpload = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    if (preview) URL.revokeObjectURL(preview);

    setSelectedImage(file);
    setPreview(URL.createObjectURL(file));
    setPrediction(null);
    setError("");
  };

  const removeImage = () => {
    if (preview) URL.revokeObjectURL(preview);

    setSelectedImage(null);
    setPreview("");
    setPrediction(null);
    setError("");

    const input = document.getElementById("retina-upload");
    if (input) input.value = "";
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setLoading(true);
    setError("");
    setPrediction(null);

    const formData = new FormData();
    formData.append("file", selectedImage);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/predict",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
         throw new Error(
          data.detail || data.error || "Analysis failed"
         );
      }

      setPrediction(data);
    } catch (err) {
      setError(
        err.message || "Unable to connect to AI backend."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">

      {/* Navigation */}
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">◉</span>
          Retina<span>AI</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About DR</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#research">Research</a>
        </div>

        <a href="#upload" className="nav-button">
          Get Started →
        </a>
      </nav>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-content">

          <div className="eyebrow">
            ✦ AI-POWERED RETINAL IMAGE CLASSIFICATION
          </div>

          <h1>
            A clearer vision
            <br />
            for a <span>healthier</span>
            <br />
            future.
          </h1>

          <p>
            Explore AI-assisted diabetic retinopathy screening
            using deep learning. Upload a retinal image and
            explore its predicted severity classification.
          </p>

          <div className="hero-buttons">
            <a href="#upload" className="primary-button">
              Upload Retinal Image →
            </a>

            <a href="#about" className="secondary-button">
              ▶ Learn More
            </a>
          </div>

          <div className="hero-note">
            ✦ Research and educational project
          </div>
        </div>

        {/* Retinal Image Visual */}
        <div className="hero-visual">

          <div className="image-decoration"></div>

          <div className="retina-card">
            <div className="retina-label">
              RETINAL IMAGE PREVIEW
            </div>

            <div className="retina-placeholder">
              <img
                src={retinaImage}
                alt="Sample retinal image"
                className="retina-image"
              />

              <span>RETINAL IMAGE</span>
              <small>AI image analysis interface</small>
            </div>

            <div className="retina-footer">
              <span>✦ RetinaAI</span>
              <span>EfficientNet-B0</span>
            </div>
          </div>

          <div className="floating-tag">
            ✦ Deep Learning
          </div>

          <div className="floating-result">
            <span>AI ANALYSIS</span>
            <h3>Awaiting Image</h3>
            <p>Upload an image to begin</p>
            <div className="result-line"></div>
          </div>

        </div>
      </section>

      {/* Statistics */}
      <section className="stats" id="research">

        <div className="stat-item">
          <h2>05</h2>
          <p>DR Severity Classes</p>
        </div>

        <div className="stat-item">
          <h2>3,662</h2>
          <p>Retinal Images</p>
        </div>

        <div className="stat-item">
          <h2>05</h2>
          <p>Model Experiments</p>
        </div>

        <div className="stat-item">
          <h2>77.35%</h2>
          <p>Best Validation Accuracy</p>
        </div>

      </section>

      {/* About DR */}
      <section className="about-section" id="about">

        <div className="section-heading">
          <span>UNDERSTANDING THE CONDITION</span>
          <h2>What is Diabetic Retinopathy?</h2>
          <p>
            Diabetic Retinopathy is an eye condition caused by
            diabetes that affects the blood vessels in the retina.
            Early identification and professional eye examinations
            are important for protecting vision.
          </p>
        </div>

        <div className="about-visual">
          <div className="about-eye">
            <span>◎</span>
          </div>
          <div className="about-caption">
            RETINAL HEALTH AWARENESS
          </div>
        </div>

      </section>

      {/* How It Works */}
      <section className="how-section" id="how-it-works">

        <div className="section-heading">
          <span>OUR TECHNOLOGY</span>
          <h2>How RetinaAI Works</h2>
          <p>
            A simple look at our AI-assisted image classification process.
          </p>
        </div>

        <div className="steps">

          <div className="step-card">
            <div className="step-icon">01</div>
            <h3>Upload Image</h3>
            <p>Select a retinal image for analysis.</p>
          </div>

          <div className="step-card">
            <div className="step-icon">02</div>
            <h3>AI Processing</h3>
            <p>Our EfficientNet-B0 model processes the image.</p>
          </div>

          <div className="step-card">
            <div className="step-icon">03</div>
            <h3>View Results</h3>
            <p>Explore the predicted DR severity category.</p>
          </div>

        </div>

      </section>

      {/* Upload and AI Analysis */}
      <section className="upload-section" id="upload">

        <div className="upload-content">

          <span>EXPLORE OUR AI MODEL</span>

          <h2>Ready to analyse a retinal image?</h2>

          <p>
            Select a retinal image from your computer
            to preview it before running the AI analysis.
          </p>

          <div className="upload-icon">⇧</div>

          <h3>Upload a Retinal Image</h3>

          <p className="upload-hint">
            Supported formats: JPG, JPEG, PNG
          </p>

          <input
            type="file"
            id="retina-upload"
            accept="image/png,image/jpeg,image/jpg"
            onChange={handleImageUpload}
            hidden
          />

          <label
            htmlFor="retina-upload"
            className="primary-button"
            style={{
              display: "inline-block",
              cursor: "pointer"
            }}
          >
            Choose Image ↑
          </label>

          {preview && (
            <div className="uploaded-preview">

              <h3>Selected Image</h3>

              <img
                src={preview}
                alt="Uploaded retinal preview"
                style={{
                  width: "100%",
                  maxWidth: "350px",
                  maxHeight: "300px",
                  objectFit: "contain",
                  borderRadius: "15px",
                  marginTop: "15px"
                }}
              />

              <p>{selectedImage?.name}</p>

              <button
                className="secondary-button"
                onClick={removeImage}
                disabled={loading}
                style={{
                  cursor: loading ? "not-allowed" : "pointer",
                  marginTop: "15px"
                }}
              >
                Remove Image
              </button>

              <div style={{ marginTop: "25px" }}>
                <button
                  className="primary-button"
                  onClick={handleAnalyze}
                  disabled={loading}
                  style={{
                    cursor: loading ? "wait" : "pointer",
                    opacity: loading ? 0.7 : 1
                  }}
                >
                  {loading ? "Analysing Image..." : "Analyse Image →"}
                </button>
              </div>

            </div>
          )}

          {error && (
            <div
              className="prediction-result"
              style={{ marginTop: "25px" }}
            >
              <h3>Analysis Error</h3>
              <p>{error}</p>
            </div>
          )}

          {prediction && (
            <div
              className="prediction-result"
              style={{
                marginTop: "30px",
                padding: "25px",
                borderRadius: "18px",
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.2)"
              }}
            >
              <span>✦ AI ANALYSIS COMPLETE</span>

              <h3 style={{ marginTop: "15px" }}>
                Predicted Classification
              </h3>

              <h2 style={{ marginTop: "10px" }}>
                {prediction.prediction}
              </h2>

              <p style={{ marginTop: "10px" }}>
                Model Confidence: {prediction.confidence}%
              </p>

              <small style={{ display: "block", marginTop: "15px" }}>
                {prediction.disclaimer}
              </small>
            </div>
          )}

          <p className="upload-hint" style={{ marginTop: "25px" }}>
            Research prototype only. Results are not a medical diagnosis.
            Consult an eye-care professional for medical evaluation.
          </p>

        </div>

      </section>

      {/* Footer */}
      <footer>

        <div className="logo">
          <span className="logo-icon">◉</span>
          Retina<span>AI</span>
        </div>

        <p>
          An academic project exploring AI-assisted
          diabetic retinopathy classification.
        </p>

        <small>
          For research and educational purposes only.
          Not a medical diagnostic tool.
        </small>

      </footer>

    </div>
  );
}

export default App;
