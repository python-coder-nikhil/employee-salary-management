def test_ask_average_salary_india(client, sample_employees):
    response = client.post("/ask", json={"question": "What is the average salary in India?"})
    assert response.status_code == 200
    body = response.json()
    assert body["intent"] == "avg_by_country"
    assert "India" in body["answer"]
    assert body["data"]["average_salary"] == 900000


def test_ask_top_highest(client, sample_employees):
    response = client.post("/ask", json={"question": "Show top 10 highest paid employees."})
    assert response.status_code == 200
    body = response.json()
    assert body["intent"] == "top_highest"
    assert len(body["data"]) == 5


def test_ask_department_spend(client, sample_employees):
    response = client.post(
        "/ask",
        json={"question": "Which department spends the most on salaries?"},
    )
    assert response.status_code == 200
    body = response.json()
    assert body["intent"] == "highest_department"
    assert body["data"]["department"] == "Sales"


def test_ask_above_threshold(client, sample_employees):
    response = client.post(
        "/ask",
        json={"question": "How many employees earn above 100000?"},
    )
    assert response.status_code == 200
    body = response.json()
    assert body["intent"] == "above_threshold"
    assert body["data"]["total"] == 4


def test_ask_unknown(client, sample_employees):
    response = client.post("/ask", json={"question": "What is the weather today?"})
    assert response.status_code == 200
    assert response.json()["intent"] == "unknown"
