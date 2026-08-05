# CompasHR — Employee Salary Management

HR-facing web app for browsing ~10,000 employees, reviewing salary distributions, and answering common compensation questions with a rule-based Ask feature.

## Stack

| Layer | Technology |
|-------|------------|
| Frontend | React, Vite, JavaScript, MUI, React Router, Axios, React Query, Recharts |
| Backend | FastAPI, SQLAlchemy, Pydantic, SQLite |
| Tests | Pytest, Vitest, React Testing Library |

## Quick start

### 1. Backend

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt
PYTHONPATH=. python -m backend.seed.seed_employees
PYTHONPATH=. uvicorn backend.main:app --reload --port 8000
```

API docs: http://127.0.0.1:8000/docs

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

UI: http://127.0.0.1:5173 (proxies `/api` to the backend)

## Tests

```bash
# Backend
source .venv/bin/activate
PYTHONPATH=. pytest backend/tests -q

# Frontend
cd frontend && npm test
```

## Features

- **Dashboard** — headcount, countries, departments, salary KPIs and charts
- **Employees** — search, filter, sort, pagination, CRUD
- **Salary Insights** — country/department comparisons, top/bottom earners
- **Ask HR Questions** — natural language → analytics (no LLM API)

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
| Demo script | [demo_script.md](demo_script.md) |

Architecture diagram: [docs/architecture.drawio](docs/architecture.drawio) · [docs/architecture.png](docs/architecture.png)

## Deployment

See [docs/deployment.md](docs/deployment.md) for Render (API) and Vercel (UI) setup.

## Project layout

```
backend/     FastAPI application
frontend/    React SPA
docs/        Engineering documentation
```
