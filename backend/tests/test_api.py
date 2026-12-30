
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_home_api():
    response = client.get("/")

    assert response.status_code == 200
    assert response.json()["message"] == "Welcome to OpsPulse AI Backend"


def test_health_api():
    response = client.get("/api/health")

    assert response.status_code == 200
    assert response.json()["status"] == "Online"


def test_monitoring_api():
    response = client.get("/api/monitoring")

    assert response.status_code == 200

    data = response.json()

    assert "cpu" in data
    assert "memory" in data
    assert "disk" in data


def test_monitoring_values():
    response = client.get("/api/monitoring")

    data = response.json()

    assert 0 <= data["cpu"]["usage"] <= 100
    assert 0 <= data["memory"]["usage"] <= 100
    assert 0 <= data["disk"]["usage"] <= 100
