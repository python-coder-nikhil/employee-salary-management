from math import ceil
from typing import Optional

from fastapi import HTTPException, status
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from backend.models.employee import Employee
from backend.repositories.employee_repository import EmployeeRepository
from backend.schemas.employee import EmployeeCreate, EmployeeUpdate


class EmployeeService:
    def __init__(self, db: Session):
        self.repo = EmployeeRepository(db)

    def list_employees(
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
    ) -> dict:
        page = max(page, 1)
        page_size = min(max(page_size, 1), 100)
        items, total = self.repo.list(
            page=page,
            page_size=page_size,
            search=search,
            country=country,
            department=department,
            min_salary=min_salary,
            max_salary=max_salary,
            sort_by=sort_by,
            sort_order=sort_order,
        )
        return {
            "items": items,
            "total": total,
            "page": page,
            "page_size": page_size,
            "total_pages": ceil(total / page_size) if total else 0,
        }

    def get_employee(self, employee_pk: int) -> Employee:
        employee = self.repo.get_by_id(employee_pk)
        if not employee:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Employee not found")
        return employee

    def create_employee(self, payload: EmployeeCreate) -> Employee:
        if self.repo.get_by_email(payload.email):
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="An employee with this email already exists",
            )

        employee_id = payload.employee_id
        if employee_id:
            if self.repo.get_by_employee_id(employee_id):
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT,
                    detail="Employee ID already exists",
                )
        else:
            employee_id = f"EMP{self.repo.next_employee_id_number():05d}"
            while self.repo.get_by_employee_id(employee_id):
                number = int(employee_id.replace("EMP", "")) + 1
                employee_id = f"EMP{number:05d}"

        employee = Employee(
            employee_id=employee_id,
            first_name=payload.first_name.strip(),
            last_name=payload.last_name.strip(),
            email=payload.email.lower(),
            country=payload.country.strip(),
            department=payload.department.strip(),
            designation=payload.designation.strip(),
            salary=payload.salary,
            currency=payload.currency,
            joining_date=payload.joining_date,
        )
        try:
            return self.repo.create(employee)
        except IntegrityError as exc:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Could not create employee due to a uniqueness conflict",
            ) from exc

    def update_employee(self, employee_pk: int, payload: EmployeeUpdate) -> Employee:
        employee = self.get_employee(employee_pk)
        data = payload.model_dump(exclude_unset=True)

        if "email" in data and data["email"]:
            existing = self.repo.get_by_email(data["email"])
            if existing and existing.id != employee.id:
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT,
                    detail="An employee with this email already exists",
                )
            data["email"] = data["email"].lower()

        for key in ("first_name", "last_name", "country", "department", "designation"):
            if key in data and isinstance(data[key], str):
                data[key] = data[key].strip()

        try:
            return self.repo.update(employee, data)
        except IntegrityError as exc:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Could not update employee due to a uniqueness conflict",
            ) from exc

    def delete_employee(self, employee_pk: int) -> None:
        employee = self.get_employee(employee_pk)
        self.repo.delete(employee)

    def filter_options(self) -> dict:
        from sqlalchemy import distinct

        from backend.models.employee import Employee as Emp

        countries = [
            r[0]
            for r in self.repo.db.query(distinct(Emp.country)).order_by(Emp.country).all()
        ]
        departments = [
            r[0]
            for r in self.repo.db.query(distinct(Emp.department)).order_by(Emp.department).all()
        ]
        return {"countries": countries, "departments": departments}
