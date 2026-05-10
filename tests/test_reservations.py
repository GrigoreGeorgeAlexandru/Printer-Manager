from app.schemas import printer


def test_create_reservation(client, auth_headers):
    # create printer first
    printer = client.post("/printers/", json={
        "type": "laser",
        "status": "available"
    }, headers=auth_headers).json()

    data = {
    "printer_id": printer["id"],
    "company_id": 1,
    "start_date": "2026-01-01",
    "end_date": "2026-01-02"
    }

    response = client.post("/reservations/", json=data, headers=auth_headers)
    assert response.status_code == 201


def test_conflict_reservation(client, auth_headers):
    printer = client.post("/printers/", json={
        "type": "laser",
        "status": "available"
    }, headers=auth_headers).json()

    data = {
    "printer_id": printer["id"],
    "company_id": 1,
    "start_date": "2026-01-01",
    "end_date": "2026-01-02"
    }

    client.post("/reservations/", json=data, headers=auth_headers)

    response = client.post("/reservations/", json=data, headers=auth_headers)
    assert response.status_code == 409