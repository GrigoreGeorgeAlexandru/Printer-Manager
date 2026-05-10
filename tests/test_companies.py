def test_create_company(client, auth_headers):
    data = {
        "name": "Test Company"
        }
    response = client.post("/companies/", json=data, headers=auth_headers)
    assert response.status_code == 201


def test_list_companies(client, auth_headers):
    response = client.get("/companies/", headers=auth_headers)
    assert response.status_code == 200