
from main import app
from fastapi.testclient import TestClient

client = TestClient(app)


def test_monitoring_status():

    response = client.get("/api/monitoring")

    assert response.status_code == 200


def test_cpu_usage():

    response = client.get("/api/monitoring")

    data = response.json()

    assert 0 <= data["cpu"]["usage"] <= 100


def test_memory_usage():

    response = client.get("/api/monitoring")

    data = response.json()

    assert 0 <= data["memory"]["usage"] <= 100


def test_disk_usage():

    response = client.get("/api/monitoring")

    data = response.json()

    assert 0 <= data["disk"]["usage"] <= 100
