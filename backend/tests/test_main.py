from fastapi.testclient import TestClient

from main import app

client = TestClient(app)


def test_home():

    response = client.get("/")

    assert response.status_code == 200

    assert response.json() == {
        "message": "Welcome to OpsPulse AI Backend"
    }


def test_health():

    response = client.get("/api/health")

    assert response.status_code == 200

    assert response.json()["status"] == "Online"


def test_monitoring():

    response = client.get("/api/monitoring")

    assert response.status_code == 200

    data = response.json()

    assert "cpu_usage" in data

    assert "memory_usage" in data

    assert "disk_usage" in data


def test_prediction():

    response = client.get(
        "/api/predict",
        params={
            "cpu": 90,
            "memory": 90,
            "disk": 85
        }
    )

    assert response.status_code == 200

    assert "incident_prediction" in response.json()

    assert "risk_probability" in response.json()