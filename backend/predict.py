from pathlib import Path
import joblib

BASE_DIR = Path(__file__).resolve().parent.parent

MODEL_PATH = (
    BASE_DIR
    / "ml-model"
    / "saved-models"
    / "incident_model.pkl"
)

model = joblib.load(MODEL_PATH)


def predict_incident(cpu, memory, disk):

    prediction = model.predict([
        [cpu, memory, disk]
    ])

    probability = model.predict_proba([
        [cpu, memory, disk]
    ])[0][1]

    return {
        "incident_prediction": int(prediction[0]),
        "risk_probability": round(
            float(probability) * 100, 2
        )
    }