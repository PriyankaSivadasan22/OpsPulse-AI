import joblib
import os

model_path = "../saved-models/incident_model.pkl"

if not os.path.exists(model_path):
    print("Model file not found!")
    exit()

model = joblib.load(model_path)

sample = [[90, 90, 85]]

prediction = model.predict(sample)

probability = model.predict_proba(sample)

print("Model Loaded Successfully!")

print("CPU Usage:", 90)
print("Memory Usage:", 90)
print("Disk Usage:", 85)

print("Prediction:", prediction[0])

print(
    "Risk Probability:",
    round(probability[0][1] * 100, 2),
    "%"
)