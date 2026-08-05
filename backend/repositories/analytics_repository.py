from sqlalchemy import case, func
from sqlalchemy.orm import Session

from backend.models.employee import Employee
from backend.schemas.employee import EmployeeRead


SALARY_BUCKETS = [
    (0, 50_000, "<50k"),
    (50_000, 100_000, "50k-100k"),
    (100_000, 500_000, "100k-500k"),
    (500_000, 1_000_000, "500k-1M"),
    (1_000_000, 5_000_000, "1M-5M"),
    (5_000_000, None, "5M+"),
]


class AnalyticsRepository:
    def __init__(self, db: Session):
        self.db = db

    def dashboard_stats(self) -> dict:
        totals = self.db.query(
            func.count(Employee.id),
            func.count(func.distinct(Employee.country)),
            func.count(func.distinct(Employee.department)),
            func.avg(Employee.salary),
            func.max(Employee.salary),
            func.min(Employee.salary),
        ).one()

        return {
            "total_employees": totals[0] or 0,
            "countries": totals[1] or 0,
            "departments": totals[2] or 0,
            "average_salary": round(float(totals[3] or 0), 2),
            "highest_salary": float(totals[4] or 0),
            "lowest_salary": float(totals[5] or 0),
            "salary_distribution": self.salary_distribution(),
            "country_distribution": self.country_distribution(),
        }

    def salary_distribution(self) -> list[dict]:
        whens = []
        for low, high, label in SALARY_BUCKETS:
            if high is None:
                whens.append((Employee.salary >= low, label))
            else:
                whens.append(((Employee.salary >= low) & (Employee.salary < high), label))

        bucket_expr = case(*whens, else_="other")
        rows = (
            self.db.query(bucket_expr.label("bucket"), func.count(Employee.id))
            .group_by("bucket")
            .all()
        )
        counts = {row[0]: row[1] for row in rows}
        return [
            {"bucket": label, "count": counts.get(label, 0)}
            for _, _, label in SALARY_BUCKETS
        ]

    def country_distribution(self) -> list[dict]:
        rows = (
            self.db.query(Employee.country, func.count(Employee.id))
            .group_by(Employee.country)
            .order_by(func.count(Employee.id).desc())
            .all()
        )
        return [{"country": r[0], "count": r[1]} for r in rows]

    def avg_by_country(self) -> list[dict]:
        rows = (
            self.db.query(
                Employee.country,
                func.avg(Employee.salary),
                func.count(Employee.id),
            )
            .group_by(Employee.country)
            .order_by(func.avg(Employee.salary).desc())
            .all()
        )
        return [
            {
                "country": r[0],
                "average_salary": round(float(r[1]), 2),
                "employee_count": r[2],
            }
            for r in rows
        ]

    def avg_by_department(self) -> list[dict]:
        rows = (
            self.db.query(
                Employee.department,
                func.avg(Employee.salary),
                func.count(Employee.id),
                func.sum(Employee.salary),
            )
            .group_by(Employee.department)
            .order_by(func.avg(Employee.salary).desc())
            .all()
        )
        return [
            {
                "department": r[0],
                "average_salary": round(float(r[1]), 2),
                "employee_count": r[2],
                "total_salary": round(float(r[3]), 2),
            }
            for r in rows
        ]

    def department_by_total_spend(self, *, highest: bool = True) -> dict | None:
        order = func.sum(Employee.salary).desc() if highest else func.sum(Employee.salary).asc()
        row = (
            self.db.query(
                Employee.department,
                func.sum(Employee.salary),
                func.avg(Employee.salary),
                func.count(Employee.id),
            )
            .group_by(Employee.department)
            .order_by(order)
            .first()
        )
        if not row:
            return None
        return {
            "department": row[0],
            "total_salary": round(float(row[1]), 2),
            "average_salary": round(float(row[2]), 2),
            "employee_count": row[3],
        }

    def top_salaries(self, limit: int = 10, *, ascending: bool = False) -> list[Employee]:
        order = Employee.salary.asc() if ascending else Employee.salary.desc()
        return self.db.query(Employee).order_by(order).limit(limit).all()

    def employees_above(self, threshold: float, limit: int = 50) -> tuple[list[Employee], int]:
        query = self.db.query(Employee).filter(Employee.salary > threshold)
        total = query.with_entities(func.count(Employee.id)).scalar() or 0
        items = query.order_by(Employee.salary.desc()).limit(limit).all()
        return items, total

    def employees_below(self, threshold: float, limit: int = 50) -> tuple[list[Employee], int]:
        query = self.db.query(Employee).filter(Employee.salary < threshold)
        total = query.with_entities(func.count(Employee.id)).scalar() or 0
        items = query.order_by(Employee.salary.asc()).limit(limit).all()
        return items, total

    def avg_salary_for_country(self, country: str) -> dict | None:
        row = (
            self.db.query(
                Employee.country,
                func.avg(Employee.salary),
                func.count(Employee.id),
            )
            .filter(Employee.country.ilike(country))
            .group_by(Employee.country)
            .first()
        )
        if not row:
            return None
        return {
            "country": row[0],
            "average_salary": round(float(row[1]), 2),
            "employee_count": row[2],
        }

    def country_comparison(self) -> list[dict]:
        return self.avg_by_country()

    def department_comparison(self) -> list[dict]:
        return self.avg_by_department()

    def serialize_employees(self, employees: list[Employee]) -> list[dict]:
        return [EmployeeRead.model_validate(e).model_dump(mode="json") for e in employees]
