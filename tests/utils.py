import requests

def get_token():
    url = "http://localhost:8080/realms/Printer-Manager/protocol/openid-connect/token"

    data = {
        "client_id": "fastapi-backend",
        "username": "admin1",
        "password": "1",
        "grant_type": "password"
    }

    response = requests.post(url, data=data)
    return response.json()["access_token"]