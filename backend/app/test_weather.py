from app.routers import weather


def test_weather_request_security(monkeypatch, capsys):
    api_key = "test_secret_key"
    monkeypatch.setattr(weather, "API_KEY", api_key)

    class MockResponse:
        status_code = 200

        def json(self):
            return {
                "name": "Pune",
                "main": {"temp": 25, "humidity": 60},
                "weather": [{"description": "clear sky"}],
                "wind": {"speed": 3},
            }
        def raise_for_status(self):
          pass
    def mock_get(url, **kwargs):
        assert kwargs.get("timeout") == 10
        return MockResponse()

    monkeypatch.setattr(weather.requests, "get", mock_get)

    result = weather.get_weather(
        "Pune",
        current_user={"phone": "test"}
    )

    captured = capsys.readouterr()

    assert api_key not in captured.out
    assert result["city"] == "Pune"