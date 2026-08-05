from datetime import date, datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator


class EmployeeBase(BaseModel):
    first_name: str = Field(..., min_length=1, max_length=100)
    last_name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    country: str = Field(..., min_length=2, max_length=100)
    department: str = Field(..., min_length=2, max_length=100)
    designation: str = Field(..., min_length=2, max_length=150)
    # High ceiling supports local currencies (e.g. JPY) without FX conversion
    salary: float = Field(..., gt=0, le=100_000_000)
    currency: str = Field(default="USD", min_length=3, max_length=3)
    joining_date: date

    @field_validator("currency")
    @classmethod
    def currency_upper(cls, value: str) -> str:
        return value.upper()

    @field_validator("email")
    @classmethod
    def email_lower(cls, value: str) -> str:
        return value.lower()


class EmployeeCreate(EmployeeBase):
    employee_id: Optional[str] = Field(default=None, max_length=32)


class EmployeeUpdate(BaseModel):
    first_name: Optional[str] = Field(default=None, min_length=1, max_length=100)
    last_name: Optional[str] = Field(default=None, min_length=1, max_length=100)
    email: Optional[EmailStr] = None
    country: Optional[str] = Field(default=None, min_length=2, max_length=100)
    department: Optional[str] = Field(default=None, min_length=2, max_length=100)
    designation: Optional[str] = Field(default=None, min_length=2, max_length=150)
    salary: Optional[float] = Field(default=None, gt=0, le=100_000_000)
    currency: Optional[str] = Field(default=None, min_length=3, max_length=3)
    joining_date: Optional[date] = None

    @field_validator("currency")
    @classmethod
    def currency_upper(cls, value: Optional[str]) -> Optional[str]:
        return value.upper() if value else value

    @field_validator("email")
    @classmethod
    def email_lower(cls, value: Optional[str]) -> Optional[str]:
        return value.lower() if value else value


class EmployeeRead(EmployeeBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    employee_id: str
    created_at: datetime
    updated_at: datetime


class EmployeeListResponse(BaseModel):
    items: list[EmployeeRead]
    total: int
    page: int
    page_size: int
    total_pages: int


class DashboardResponse(BaseModel):
    total_employees: int
    countries: int
    departments: int
    average_salary: float
    highest_salary: float
    lowest_salary: float
    salary_distribution: list[dict]
    country_distribution: list[dict]


class AnalyticsResponse(BaseModel):
    avg_salary_by_country: list[dict]
    avg_salary_by_department: list[dict]
    highest_paid_department: Optional[dict]
    lowest_paid_department: Optional[dict]
    top_10_highest: list[EmployeeRead]
    top_10_lowest: list[EmployeeRead]
    salary_distribution: list[dict]
    country_comparison: list[dict]
    department_comparison: list[dict]


class AskRequest(BaseModel):
    question: str = Field(..., min_length=3, max_length=500)


class AskResponse(BaseModel):
    question: str
    intent: str
    answer: str
    data: Optional[dict | list] = None
