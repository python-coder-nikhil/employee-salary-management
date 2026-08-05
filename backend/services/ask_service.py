import re
from dataclasses import dataclass

from sqlalchemy.orm import Session

from backend.repositories.analytics_repository import AnalyticsRepository
from backend.schemas.employee import EmployeeRead


KNOWN_COUNTRIES = [
    "India",
    "United States",
    "United Kingdom",
    "Germany",
    "Canada",
    "Australia",
    "Singapore",
    "Brazil",
    "Japan",
    "Netherlands",
]

KNOWN_DEPARTMENTS = [
    "Engineering",
    "Sales",
    "Marketing",
    "Human Resources",
    "Finance",
    "Operations",
    "Product",
    "Customer Support",
    "Legal",
    "IT",
]


@dataclass
class ParsedIntent:
    intent: str
    params: dict


class AskService:
    def __init__(self, db: Session):
        self.repo = AnalyticsRepository(db)

    def ask(self, question: str) -> dict:
        parsed = self._parse(question)
        handler = getattr(self, f"_handle_{parsed.intent}", None)
        if not handler:
            return self._unknown(question)
        result = handler(parsed.params)
        return {
            "question": question,
            "intent": parsed.intent,
            "answer": result["answer"],
            "data": result.get("data"),
        }

    def _parse(self, question: str) -> ParsedIntent:
        q = question.strip().lower()

        if re.search(r"top\s*10|highest\s+paid|highest\s+salar", q) and "department" not in q:
            if "lowest" in q or "bottom" in q:
                return ParsedIntent("top_lowest", {"limit": 10})
            return ParsedIntent("top_highest", {"limit": 10})

        if re.search(r"lowest\s+paid|bottom\s*10|lowest\s+salar", q) and "department" not in q:
            return ParsedIntent("top_lowest", {"limit": 10})

        if re.search(r"highest\s+paid\s+department|department.*(most|highest|spends)", q):
            return ParsedIntent("highest_department", {})

        if re.search(r"lowest\s+paid\s+department|department.*(least|lowest)", q):
            return ParsedIntent("lowest_department", {})

        above = re.search(r"(?:earn|earning|salary|salaries).*(?:above|over|more than|>)\s*\$?([\d,]+)", q)
        if not above:
            above = re.search(r"(?:above|over|more than|>)\s*\$?([\d,]+)", q)
        if above:
            return ParsedIntent("above_threshold", {"threshold": self._to_float(above.group(1))})

        below = re.search(r"(?:earn|earning|salary|salaries).*(?:below|under|less than|<)\s*\$?([\d,]+)", q)
        if not below:
            below = re.search(r"(?:below|under|less than|<)\s*\$?([\d,]+)", q)
        if below and "department" not in q:
            return ParsedIntent("below_threshold", {"threshold": self._to_float(below.group(1))})

        if "distribution" in q or "histogram" in q or "salary range" in q:
            return ParsedIntent("salary_distribution", {})

        if "compare" in q and "country" in q:
            return ParsedIntent("country_comparison", {})

        if "compare" in q and "department" in q:
            return ParsedIntent("department_comparison", {})

        if "average" in q or "avg" in q or "mean" in q:
            country = self._extract_country(q)
            if country:
                return ParsedIntent("avg_by_country", {"country": country})
            if "department" in q:
                return ParsedIntent("avg_by_department", {})
            if "country" in q:
                return ParsedIntent("avg_by_country_all", {})
            return ParsedIntent("overall_average", {})

        if "how many" in q and ("employee" in q or "people" in q):
            return ParsedIntent("headcount", {})

        country = self._extract_country(q)
        if country and ("salary" in q or "earn" in q):
            return ParsedIntent("avg_by_country", {"country": country})

        return ParsedIntent("unknown", {})

    def _extract_country(self, q: str) -> str | None:
        aliases = {
            "usa": "United States",
            "us": "United States",
            "u.s.": "United States",
            "u.s.a.": "United States",
            "america": "United States",
            "uk": "United Kingdom",
            "u.k.": "United Kingdom",
            "britain": "United Kingdom",
            "england": "United Kingdom",
        }
        for alias, name in aliases.items():
            if re.search(rf"\b{re.escape(alias)}\b", q):
                return name
        for country in KNOWN_COUNTRIES:
            if country.lower() in q:
                return country
        return None

    @staticmethod
    def _to_float(raw: str) -> float:
        return float(raw.replace(",", ""))

    def _handle_top_highest(self, params: dict) -> dict:
        employees = self.repo.top_salaries(params.get("limit", 10), ascending=False)
        data = [EmployeeRead.model_validate(e).model_dump(mode="json") for e in employees]
        lines = [
            f"{i}. {e['first_name']} {e['last_name']} ({e['department']}) — {e['currency']} {e['salary']:,.2f}"
            for i, e in enumerate(data, 1)
        ]
        return {
            "answer": "Top 10 highest paid employees:\n" + "\n".join(lines),
            "data": data,
        }

    def _handle_top_lowest(self, params: dict) -> dict:
        employees = self.repo.top_salaries(params.get("limit", 10), ascending=True)
        data = [EmployeeRead.model_validate(e).model_dump(mode="json") for e in employees]
        lines = [
            f"{i}. {e['first_name']} {e['last_name']} ({e['department']}) — {e['currency']} {e['salary']:,.2f}"
            for i, e in enumerate(data, 1)
        ]
        return {
            "answer": "Top 10 lowest paid employees:\n" + "\n".join(lines),
            "data": data,
        }

    def _handle_highest_department(self, _: dict) -> dict:
        data = self.repo.department_by_total_spend(highest=True)
        if not data:
            return {"answer": "No department data available.", "data": None}
        return {
            "answer": (
                f"{data['department']} spends the most on salaries "
                f"(total {data['total_salary']:,.2f} across {data['employee_count']} employees)."
            ),
            "data": data,
        }

    def _handle_lowest_department(self, _: dict) -> dict:
        data = self.repo.department_by_total_spend(highest=False)
        if not data:
            return {"answer": "No department data available.", "data": None}
        return {
            "answer": (
                f"{data['department']} has the lowest total salary spend "
                f"({data['total_salary']:,.2f} across {data['employee_count']} employees)."
            ),
            "data": data,
        }

    def _handle_above_threshold(self, params: dict) -> dict:
        threshold = params["threshold"]
        employees, total = self.repo.employees_above(threshold)
        data = [EmployeeRead.model_validate(e).model_dump(mode="json") for e in employees]
        return {
            "answer": f"{total} employees earn above {threshold:,.0f}. Showing up to {len(data)} examples.",
            "data": {"total": total, "threshold": threshold, "employees": data},
        }

    def _handle_below_threshold(self, params: dict) -> dict:
        threshold = params["threshold"]
        employees, total = self.repo.employees_below(threshold)
        data = [EmployeeRead.model_validate(e).model_dump(mode="json") for e in employees]
        return {
            "answer": f"{total} employees earn below {threshold:,.0f}. Showing up to {len(data)} examples.",
            "data": {"total": total, "threshold": threshold, "employees": data},
        }

    def _handle_salary_distribution(self, _: dict) -> dict:
        data = self.repo.salary_distribution()
        lines = [f"{b['bucket']}: {b['count']} employees" for b in data]
        return {
            "answer": "Salary distribution:\n" + "\n".join(lines),
            "data": data,
        }

    def _handle_country_comparison(self, _: dict) -> dict:
        data = self.repo.country_comparison()
        lines = [
            f"{r['country']}: avg {r['average_salary']:,.2f} ({r['employee_count']} employees)"
            for r in data
        ]
        return {
            "answer": "Average salary by country:\n" + "\n".join(lines),
            "data": data,
        }

    def _handle_department_comparison(self, _: dict) -> dict:
        data = self.repo.department_comparison()
        lines = [
            f"{r['department']}: avg {r['average_salary']:,.2f} ({r['employee_count']} employees)"
            for r in data
        ]
        return {
            "answer": "Average salary by department:\n" + "\n".join(lines),
            "data": data,
        }

    def _handle_avg_by_country(self, params: dict) -> dict:
        data = self.repo.avg_salary_for_country(params["country"])
        if not data:
            return {
                "answer": f"No employees found in {params['country']}.",
                "data": None,
            }
        return {
            "answer": (
                f"Average salary in {data['country']} is {data['average_salary']:,.2f} "
                f"across {data['employee_count']} employees."
            ),
            "data": data,
        }

    def _handle_avg_by_country_all(self, _: dict) -> dict:
        return self._handle_country_comparison({})

    def _handle_avg_by_department(self, _: dict) -> dict:
        return self._handle_department_comparison({})

    def _handle_overall_average(self, _: dict) -> dict:
        stats = self.repo.dashboard_stats()
        return {
            "answer": f"Overall average salary is {stats['average_salary']:,.2f} across {stats['total_employees']} employees.",
            "data": {
                "average_salary": stats["average_salary"],
                "total_employees": stats["total_employees"],
            },
        }

    def _handle_headcount(self, _: dict) -> dict:
        stats = self.repo.dashboard_stats()
        return {
            "answer": f"There are {stats['total_employees']} employees in the organization.",
            "data": {"total_employees": stats["total_employees"]},
        }

    def _unknown(self, question: str) -> dict:
        return {
            "question": question,
            "intent": "unknown",
            "answer": (
                "I couldn't understand that question. Try asking about average salary by country, "
                "top paid employees, department spend, salary distribution, or employees earning above/below a amount."
            ),
            "data": {
                "examples": [
                    "What is the average salary in India?",
                    "Which department spends the most on salaries?",
                    "Show top 10 highest paid employees.",
                    "How many employees earn above 100000?",
                ]
            },
        }
