# CompasHR — Employee Salary Management

HR-facing web app for an organization with ~10,000 employees. Helps an HR manager browse salary data, review distributions, and answer common compensation questions without spreadsheets.

## Live demo

- **Demo video:** [Watch on Google Drive](https://drive.google.com/file/d/1yB5c5W3YkECSQV2NMnTCw7MPcf2z2IvY/view?usp=sharing)
- **Live UI:** https://employee-salary-management-ten.vercel.app
- **Live API:** https://employee-salary-management-bm04.onrender.com
- **API docs:** https://employee-salary-management-bm04.onrender.com/docs
- **Repository:** https://github.com/python-coder-nikhil/employee-salary-management

## Stack

| Layer | Technology |
|-------|------------|
| Frontend | React, Vite, JavaScript, MUI, React Router, Axios, React Query, Recharts |
| Backend | FastAPI, SQLAlchemy, Pydantic, SQLite |
| Tests | Pytest, Vitest, React Testing Library |

## Quick start

### Backend

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt
PYTHONPATH=. python -m backend.seed.seed_employees
PYTHONPATH=. uvicorn backend.main:app --reload --port 8000
```

API docs: http://127.0.0.1:8000/docs

### Frontend

```bash
cd frontend
npm install
npm run dev
```

UI: http://127.0.0.1:5173 (proxies `/api` → backend)

## Tests

```bash
source .venv/bin/activate
PYTHONPATH=. pytest backend/tests -q

cd frontend && npm test
```

## Features

- **Dashboard** — headcount, countries, departments, salary KPIs and charts
- **Employees** — search, filter, sort, pagination, create / edit / delete
- **Salary Insights** — country/department comparisons, top/bottom earners
- **Ask HR Questions** — natural-language questions mapped to analytics (rule-based, no LLM API)

## Documentation

| Doc | Path |
|-----|------|
| Requirements | [docs/requirements.md](docs/requirements.md) |
| Architecture | [docs/architecture.md](docs/architecture.md) |
| Design decisions | [docs/design-decisions.md](docs/design-decisions.md) |
| Trade-offs | [docs/tradeoffs.md](docs/tradeoffs.md) |
| Performance | [docs/performance.md](docs/performance.md) |
| Testing | [docs/testing.md](docs/testing.md) |
| Deployment | [docs/deployment.md](docs/deployment.md) |
| AI usage | [docs/ai-prompts.md](docs/ai-prompts.md) |

Architecture diagram: [docs/architecture.drawio](docs/architecture.drawio) · [docs/architecture.png](docs/architecture.png)

## Project layout

```
backend/     FastAPI application (api → services → repositories)
frontend/    React SPA
docs/        Requirements, architecture, and engineering notes
```
