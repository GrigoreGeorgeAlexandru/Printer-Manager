import pytest
from fastapi.testclient import TestClient

from app.main import app

@pytest.fixture
def client():
    return TestClient(app)

from tests.utils import get_token

@pytest.fixture
def auth_headers():
    token = get_token()
    return {
        "Authorization": f"Bearer {token}"
    }