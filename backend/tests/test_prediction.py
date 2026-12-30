
from predict import predict_incident


def test_prediction_response():

    result = predict_incident(90, 90, 85)

    assert "incident_prediction" in result
    assert "risk_probability" in result


def test_prediction_value():

    result = predict_incident(90, 90, 85)

    assert result["incident_prediction"] in [0, 1]


def test_probability_range():

    result = predict_incident(90, 90, 85)

    assert 0 <= result["risk_probability"] <= 100


def test_normal_prediction():

    result = predict_incident(30, 35, 40)

    assert result["incident_prediction"] in [0, 1]
