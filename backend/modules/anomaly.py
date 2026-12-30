
from sklearn.ensemble import IsolationForest

model = IsolationForest(
    contamination=0.1,
    random_state=42
)

training_data = [
    [20, 30, 40],
    [25, 35, 45],
    [30, 40, 50],
    [35, 45, 55],
    [40, 50, 60],
    [45, 55, 65],
    [50, 60, 70],
    [55, 65, 75],
    [60, 70, 80],
    [65, 75, 85]
]

model.fit(training_data)


def detect_anomaly(cpu, memory, disk):

    result = model.predict([[cpu, memory, disk]])

    return {
        "anomaly": int(result[0] == -1),
        "status": (
            "Anomaly Detected"
            if result[0] == -1
            else "Normal"
        )
    }
