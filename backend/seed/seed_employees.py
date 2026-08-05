"""
Seed 10,000 realistic employee records.

Usage (from project root):
    python -m backend.seed.seed_employees
"""

from __future__ import annotations

import random
import sys
from datetime import date, timedelta
from pathlib import Path

from faker import Faker
from sqlalchemy.orm import Session

ROOT = Path(__file__).resolve().parents[2]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from backend.database.session import SessionLocal, init_db
from backend.models.employee import Employee

fake = Faker()
Faker.seed(42)
random.seed(42)

TOTAL_EMPLOYEES = 10_000
BATCH_SIZE = 500

COUNTRY_WEIGHTS = [
    ("India", 0.28, "INR", (400_000, 3_500_000)),
    ("United States", 0.22, "USD", (45_000, 220_000)),
    ("United Kingdom", 0.10, "GBP", (28_000, 140_000)),
    ("Germany", 0.08, "EUR", (35_000, 130_000)),
    ("Canada", 0.07, "CAD", (40_000, 160_000)),
    ("Australia", 0.06, "AUD", (45_000, 170_000)),
    ("Singapore", 0.05, "SGD", (40_000, 180_000)),
    ("Brazil", 0.05, "BRL", (30_000, 250_000)),
    ("Japan", 0.05, "JPY", (3_500_000, 14_000_000)),
    ("Netherlands", 0.04, "EUR", (35_000, 125_000)),
]

DEPARTMENT_WEIGHTS = [
    ("Engineering", 0.28),
    ("Sales", 0.14),
    ("Marketing", 0.10),
    ("Customer Support", 0.10),
    ("Operations", 0.09),
    ("Product", 0.08),
    ("Finance", 0.07),
    ("IT", 0.06),
    ("Human Resources", 0.05),
    ("Legal", 0.03),
]

DESIGNATIONS = {
    "Engineering": ["Software Engineer", "Senior Engineer", "Staff Engineer", "Engineering Manager", "QA Engineer"],
    "Sales": ["Sales Associate", "Account Executive", "Sales Manager", "SDR"],
    "Marketing": ["Marketing Specialist", "Content Manager", "Growth Marketer", "Brand Manager"],
    "Customer Support": ["Support Agent", "Support Lead", "Customer Success Manager"],
    "Operations": ["Operations Analyst", "Ops Manager", "Logistics Coordinator"],
    "Product": ["Product Manager", "Product Designer", "Product Analyst"],
    "Finance": ["Financial Analyst", "Accountant", "Finance Manager", "Controller"],
    "IT": ["Systems Admin", "IT Support", "Security Analyst", "Network Engineer"],
    "Human Resources": ["HR Generalist", "Recruiter", "HR Manager", "People Ops"],
    "Legal": ["Legal Counsel", "Compliance Officer", "Paralegal"],
}

# Department multipliers relative to country mid-range
DEPT_MULTIPLIER = {
    "Engineering": 1.15,
    "Product": 1.12,
    "Sales": 1.05,
    "Legal": 1.10,
    "Finance": 1.02,
    "Marketing": 0.98,
    "IT": 1.00,
    "Operations": 0.92,
    "Human Resources": 0.90,
    "Customer Support": 0.85,
}


def _weighted_choice(items: list[tuple]) -> tuple:
    labels = [i[0] for i in items]
    weights = [i[1] for i in items]
    return random.choices(items, weights=weights, k=1)[0]


def _salary_for(country_meta: tuple, department: str) -> float:
    _, _, _, (low, high) = country_meta
    mid = (low + high) / 2
    spread = (high - low) / 2
    # Skew toward mid-low with occasional high earners
    base = random.gauss(mid * 0.85, spread * 0.35)
    base = max(low, min(high, base))
    base *= DEPT_MULTIPLIER.get(department, 1.0)
    if random.random() < 0.04:
        base *= random.uniform(1.3, 1.8)
    return round(base, 2)


def _joining_date() -> date:
    start = date.today() - timedelta(days=365 * 12)
    end = date.today() - timedelta(days=30)
    return fake.date_between(start_date=start, end_date=end)


def build_employees(count: int) -> list[Employee]:
    employees: list[Employee] = []
    used_emails: set[str] = set()

    for i in range(1, count + 1):
        country_meta = _weighted_choice(COUNTRY_WEIGHTS)
        country, _, currency, _ = country_meta
        dept_meta = _weighted_choice(DEPARTMENT_WEIGHTS)
        department = dept_meta[0]
        designation = random.choice(DESIGNATIONS[department])

        first = fake.first_name()
        last = fake.last_name()
        email = f"{first.lower()}.{last.lower()}{i}@example.com"
        while email in used_emails:
            email = f"{first.lower()}.{last.lower()}{i}.{random.randint(1, 999)}@example.com"
        used_emails.add(email)

        employees.append(
            Employee(
                employee_id=f"EMP{i:05d}",
                first_name=first,
                last_name=last,
                email=email,
                country=country,
                department=department,
                designation=designation,
                salary=_salary_for(country_meta, department),
                currency=currency,
                joining_date=_joining_date(),
            )
        )
    return employees


def seed(db: Session, count: int = TOTAL_EMPLOYEES, replace: bool = True) -> int:
    if replace:
        db.query(Employee).delete()
        db.commit()

    existing = db.query(Employee).count()
    if existing >= count and not replace:
        print(f"Already have {existing} employees; skipping seed.")
        return existing

    employees = build_employees(count)
    for start in range(0, len(employees), BATCH_SIZE):
        batch = employees[start : start + BATCH_SIZE]
        db.bulk_save_objects(batch)
        db.commit()
        print(f"Inserted {min(start + BATCH_SIZE, count)} / {count}")

    return count


def main() -> None:
    init_db()
    db = SessionLocal()
    try:
        total = seed(db)
        print(f"Seeded {total} employees successfully.")
    finally:
        db.close()


if __name__ == "__main__":
    main()
