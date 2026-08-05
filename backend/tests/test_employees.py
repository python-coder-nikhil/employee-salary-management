from datetime import date


def test_create_employee(client):
    payload = {
        "first_name": "Nikhil",
        "last_name": "Patel",
        "email": "nikhil.patel@example.com",
        "country": "India",
        "department": "Engineering",
        "designation": "Software Engineer",
        "salary": 1500000,
        "currency": "inr",
        "joining_date": str(date(2022, 4, 1)),
    }
    response = client.post("/employees", json=payload)
    assert response.status_code == 201
    body = response.json()
    assert body["email"] == "nikhil.patel@example.com"
    assert body["currency"] == "INR"
    assert body["employee_id"].startswith("EMP")


def test_create_employee_duplicate_email(client, sample_employees):
    payload = {
        "first_name": "Ada",
        "last_name": "Clone",
        "email": "ada@example.com",
        "country": "India",
        "department": "Engineering",
        "designation": "Engineer",
        "salary": 100000,
        "currency": "USD",
        "joining_date": "2023-01-01",
    }
    response = client.post("/employees", json=payload)
    assert response.status_code == 409


def test_create_employee_validation(client):
    response = client.post(
        "/employees",
        json={
            "first_name": "X",
            "last_name": "Y",
            "email": "not-an-email",
            "country": "India",
            "department": "Engineering",
            "designation": "Engineer",
            "salary": -10,
            "currency": "USD",
            "joining_date": "2023-01-01",
        },
    )
    assert response.status_code == 422


def test_list_employees_pagination_and_filter(client, sample_employees):
    response = client.get("/employees", params={"country": "India", "page_size": 10})
    assert response.status_code == 200
    body = response.json()
    assert body["total"] == 1
    assert body["items"][0]["first_name"] == "Priya"


def test_search_employees(client, sample_employees):
    response = client.get("/employees", params={"search": "turing"})
    assert response.status_code == 200
    assert response.json()["total"] == 1


def test_get_update_delete_employee(client, sample_employees):
    employee_id = sample_employees[0].id
    get_resp = client.get(f"/employees/{employee_id}")
    assert get_resp.status_code == 200

    update_resp = client.put(
        f"/employees/{employee_id}",
        json={"salary": 125000, "designation": "Principal Engineer"},
    )
    assert update_resp.status_code == 200
    assert update_resp.json()["salary"] == 125000
    assert update_resp.json()["designation"] == "Principal Engineer"

    delete_resp = client.delete(f"/employees/{employee_id}")
    assert delete_resp.status_code == 204

    missing = client.get(f"/employees/{employee_id}")
    assert missing.status_code == 404
