from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware

from monitor import get_system_metrics
from predict import predict_incident

app = FastAPI(
    title="OpsPulse AI",
    description="IT Incident Prediction Platform",
    version="1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.get("/")
def home():
    return {
        "message": "Welcome to OpsPulse AI Backend"
    }

@app.get("/api/health")
def health():
    return {
        "status": "Online",
        "application": "OpsPulse AI"
    }

@app.get("/api/monitoring")
def monitoring():
    return get_system_metrics()

@app.get("/api/predict")
def prediction(
    cpu: float = Query(50, ge=0, le=100),
    memory: float = Query(50, ge=0, le=100),
    disk: float = Query(50, ge=0, le=100)
):
    return predict_incident(cpu, memory, disk)
@app.get("/api/monitoring")
def monitoring():
    return get_system_metrics()
@app.post("/api/predict")
def predict(data: dict):

    cpu = data["cpu"]
    memory = data["memory"]
    disk = data["disk"]

    result = predict_incident(
        cpu,
        memory,
        disk
    )

    return result