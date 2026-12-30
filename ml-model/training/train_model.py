
import pandas as pd

from sklearn.ensemble import RandomForestClassifier

import joblib
import os

# Sample dataset
data = {
    "cpu": [20, 30, 40, 80, 90, 95, 25, 85],
    "memory": [30, 40, 45, 85, 90, 95, 35, 88],
    "disk": [40, 50, 55, 80, 90, 95, 45, 85],
    "incident": [0, 0, 0, 1, 1, 1, 0, 1]
}

# Convert into DataFrame
df = pd.DataFrame(data)

# Input features
X = df[["cpu", "memory", "disk"]]

# Target
y = df["incident"]

# Create ML model
model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

# Train model
model.fit(X, y)

# Create model folder
os.makedirs("../saved-models", exist_ok=True)

# Save trained model
joblib.dump(
    model,
    "../saved-models/incident_model.pkl"
)

print("Model trained successfully!")
print("Model saved successfully!")
