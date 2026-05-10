def test_list_printers(client, auth_headers):
    response = client.get("/printers/", headers=auth_headers)
    assert response.status_code == 200


def test_create_printer(client, auth_headers):
    data = {
        "type": "laser",
        "status": "available"
    }

    response = client.post("/printers/", json=data, headers=auth_headers)
    assert response.status_code == 201
    assert response.json()["type"] == "laser"


def test_get_printer_not_found(client, auth_headers):
    response = client.get("/printers/9999", headers=auth_headers)
    assert response.status_code == 404


def test_delete_printer(client, auth_headers):
    # create first
    data = {"type": "inkjet", "status": "available"}
    res = client.post("/printers/", json=data, headers=auth_headers)
    printer_id = res.json()["id"]

    # delete
    response = client.delete(f"/printers/{printer_id}", headers=auth_headers)
    assert response.status_code == 204