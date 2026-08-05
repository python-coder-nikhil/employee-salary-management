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


def test_analytics(client, sample_employees):
    response = client.get("/analytics")
    assert response.status_code == 200
    body = response.json()
    assert len(body["top_10_highest"]) == 5
    assert body["top_10_highest"][0]["salary"] == 900000
    assert body["highest_paid_department"]["department"] == "Sales"
    assert body["avg_salary_by_country"]
    assert body["avg_salary_by_department"]
