from typing import Optional

from sqlalchemy import func, or_
from sqlalchemy.orm import Session

from backend.models.employee import Employee


SORTABLE_COLUMNS = {
    "id": Employee.id,
    "employee_id": Employee.employee_id,
    "first_name": Employee.first_name,
    "last_name": Employee.last_name,
    "email": Employee.email,
    "country": Employee.country,
    "department": Employee.department,
    "designation": Employee.designation,
    "salary": Employee.salary,
    "joining_date": Employee.joining_date,
}


class EmployeeRepository:
    def __init__(self, db: Session):
        self.db = db

    def get_by_id(self, employee_pk: int) -> Optional[Employee]:
        return self.db.get(Employee, employee_pk)

    def get_by_employee_id(self, employee_id: str) -> Optional[Employee]:
        return (
            self.db.query(Employee)
            .filter(Employee.employee_id == employee_id)
            .first()
        )

    def get_by_email(self, email: str) -> Optional[Employee]:
        return self.db.query(Employee).filter(Employee.email == email.lower()).first()

    def list(
        self,
        *,
        page: int = 1,
        page_size: int = 20,
        search: Optional[str] = None,
        country: Optional[str] = None,
        department: Optional[str] = None,
        min_salary: Optional[float] = None,
        max_salary: Optional[float] = None,
        sort_by: str = "id",
        sort_order: str = "asc",
    ) -> tuple[list[Employee], int]:
        query = self.db.query(Employee)

        if search:
            term = f"%{search.strip()}%"
            query = query.filter(
                or_(
                    Employee.first_name.ilike(term),
                    Employee.last_name.ilike(term),
                    Employee.email.ilike(term),
                    Employee.employee_id.ilike(term),
                    Employee.designation.ilike(term),
                )
            )

        if country:
            query = query.filter(Employee.country == country)
        if department:
            query = query.filter(Employee.department == department)
        if min_salary is not None:
            query = query.filter(Employee.salary >= min_salary)
        if max_salary is not None:
            query = query.filter(Employee.salary <= max_salary)

        total = query.with_entities(func.count(Employee.id)).scalar() or 0

        column = SORTABLE_COLUMNS.get(sort_by, Employee.id)
        query = query.order_by(column.desc() if sort_order.lower() == "desc" else column.asc())

        offset = (page - 1) * page_size
        items = query.offset(offset).limit(page_size).all()
        return items, total

    def create(self, employee: Employee) -> Employee:
        self.db.add(employee)
        self.db.commit()
        self.db.refresh(employee)
        return employee

    def update(self, employee: Employee, data: dict) -> Employee:
        for key, value in data.items():
            setattr(employee, key, value)
        self.db.commit()
        self.db.refresh(employee)
        return employee

    def delete(self, employee: Employee) -> None:
        self.db.delete(employee)
        self.db.commit()

    def count(self) -> int:
        return self.db.query(func.count(Employee.id)).scalar() or 0

    def next_employee_id_number(self) -> int:
        return (self.count() or 0) + 1
