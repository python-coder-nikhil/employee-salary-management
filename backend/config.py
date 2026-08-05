from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "Employee Salary Management API"
    database_url: str = "sqlite:///./employee_salary.db"
    cors_origins: str = (
        "http://localhost:5173,"
        "http://127.0.0.1:5173,"
        "https://employee-salary-management-ten.vercel.app"
    )
    cors_origin_regex: str = r"https://.*\.vercel\.app"
    auto_seed_if_empty: bool = True
    log_level: str = "INFO"

    @property
    def cors_origin_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]


settings = Settings()
