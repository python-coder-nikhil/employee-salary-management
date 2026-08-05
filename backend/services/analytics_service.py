from sqlalchemy.orm import Session

from backend.repositories.analytics_repository import AnalyticsRepository
from backend.schemas.employee import EmployeeRead


class AnalyticsService:
    def __init__(self, db: Session):
        self.repo = AnalyticsRepository(db)

    def get_dashboard(self) -> dict:
        return self.repo.dashboard_stats()

    def get_analytics(self) -> dict:
        dept_avgs = self.repo.avg_by_department()
        return {
            "avg_salary_by_country": self.repo.avg_by_country(),
            "avg_salary_by_department": dept_avgs,
            "highest_paid_department": self.repo.department_by_total_spend(highest=True),
            "lowest_paid_department": self.repo.department_by_total_spend(highest=False),
            "top_10_highest": [
                EmployeeRead.model_validate(e) for e in self.repo.top_salaries(10, ascending=False)
            ],
            "top_10_lowest": [
                EmployeeRead.model_validate(e) for e in self.repo.top_salaries(10, ascending=True)
            ],
            "salary_distribution": self.repo.salary_distribution(),
            "country_comparison": self.repo.country_comparison(),
            "department_comparison": self.repo.department_comparison(),
        }
