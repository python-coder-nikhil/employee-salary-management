def test_dashboard(client, sample_employees):
    response = client.get("/dashboard")
    assert response.status_code == 200
    body = response.json()
    assert body["total_employees"] == 5
    assert body["countries"] == 3
    assert body["departments"] >= 3
    assert body["highest_salary"] == 900000
    assert body["lowest_salary"] == 75000
    assert len(body["salary_distribution"]) == 6
    assert len(body["country_distribution"]) == 3
    assert {b["bucket"] for b in body["salary_distribution"]} == {
        "<50k",
        "50k-100k",
        "100k-500k",
        "500k-1M",
        "1M-5M",
        "5M+",
    }


def test_analytics(client, sample_employees):
    response = client.get("/analytics")
    assert response.status_code == 200
    body = response.json()
    assert len(body["top_10_highest"]) == 5
    assert body["top_10_highest"][0]["salary"] == 900000
    assert body["highest_paid_department"]["department"] == "Sales"
    assert body["avg_salary_by_country"]
    assert body["avg_salary_by_department"]


def test_analytics_accepts_high_local_currency_salary(client, db_session):
    from datetime import date

    from backend.models.employee import Employee

    db_session.add(
        Employee(
            employee_id="EMP99999",
            first_name="Yuki",
            last_name="Tanaka",
            email="yuki.tanaka@example.com",
            country="Japan",
            department="Engineering",
            designation="Staff Engineer",
            salary=21_187_620.48,
            currency="JPY",
            joining_date=date(2019, 1, 1),
        )
    )
    db_session.commit()

    response = client.get("/analytics")
    assert response.status_code == 200
    assert response.json()["top_10_highest"][0]["salary"] == 21187620.48

    list_resp = client.get("/employees", params={"country": "Japan", "sort_by": "salary", "sort_order": "desc"})
    assert list_resp.status_code == 200
    assert list_resp.json()["total"] == 1
