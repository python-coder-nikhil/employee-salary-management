from datetime import date

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from backend.database.session import Base, get_db
from backend.main import app
from backend.models.employee import Employee


@pytest.fixture()
def db_session():
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(bind=engine)
    TestingSession = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    session = TestingSession()
    try:
        yield session
    finally:
        session.close()
        Base.metadata.drop_all(bind=engine)


@pytest.fixture()
def client(db_session):
    def override_get_db():
        try:
            yield db_session
        finally:
            pass

    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()


@pytest.fixture()
def sample_employees(db_session):
    employees = [
        Employee(
            employee_id="EMP00001",
            first_name="Ada",
            last_name="Lovelace",
            email="ada@example.com",
            country="United Kingdom",
            department="Engineering",
            designation="Software Engineer",
            salary=120000,
            currency="GBP",
            joining_date=date(2018, 5, 1),
        ),
        Employee(
            employee_id="EMP00002",
            first_name="Alan",
            last_name="Turing",
            email="alan@example.com",
            country="United Kingdom",
            department="Engineering",
            designation="Staff Engineer",
            salary=180000,
            currency="GBP",
            joining_date=date(2016, 3, 12),
        ),
        Employee(
            employee_id="EMP00003",
            first_name="Grace",
            last_name="Hopper",
            email="grace@example.com",
            country="United States",
            department="Product",
            designation="Product Manager",
            salary=140000,
            currency="USD",
            joining_date=date(2019, 8, 20),
        ),
        Employee(
            employee_id="EMP00004",
            first_name="Katherine",
            last_name="Johnson",
            email="katherine@example.com",
            country="United States",
            department="Finance",
            designation="Financial Analyst",
            salary=75000,
            currency="USD",
            joining_date=date(2020, 1, 15),
        ),
        Employee(
            employee_id="EMP00005",
            first_name="Priya",
            last_name="Sharma",
            email="priya@example.com",
            country="India",
            department="Sales",
            designation="Account Executive",
            salary=900000,
            currency="INR",
            joining_date=date(2021, 11, 1),
        ),
    ]
    db_session.add_all(employees)
    db_session.commit()
    return employees
