# Architecture

## System overview

CompasHR is a two-tier web application:

1. **React SPA** (Vite) — HR-facing UI for dashboard, employees, insights, and Ask
2. **FastAPI service** — REST API, validation, analytics, rule-based question parsing
3. **SQLite** — single-file relational store with indexes tuned for list/filter and aggregate queries

```
Browser → React (MUI) → Axios/React Query → FastAPI → Services → Repositories → SQLite
```

## Folder structure

```
backend/
  api/            # HTTP route handlers
  services/       # Business logic
  repositories/   # SQLAlchemy data access
  models/         # ORM entities
  schemas/        # Pydantic request/response models
  database/       # Engine, session, init
  seed/           # 10k employee generator
  tests/

frontend/
  src/
    components/
    pages/
    hooks/
    services/
    utils/
    tests/
```

## Data flow

1. UI pages call hooks (`useEmployees`, `useDashboard`, …)
2. Hooks use React Query against thin service functions
3. Axios hits `/api/*` (dev proxy) or `VITE_API_URL`
4. FastAPI routers depend on a DB session and delegate to services
5. Services call repositories; repositories own SQL

## API flow

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/employees` | Paginated list + filters/sort |
| GET | `/employees/{id}` | Detail |
| POST | `/employees` | Create |
| PUT | `/employees/{id}` | Update |
| DELETE | `/employees/{id}` | Delete |
| GET | `/employees/meta/filters` | Distinct countries/departments |
| GET | `/dashboard` | KPI + distributions |
| GET | `/analytics` | Insights payload |
| POST | `/ask` | Natural-language → analytics |
| GET | `/health` | Liveness |

## Database design

**employees**

| Column | Notes |
|--------|-------|
| id | PK |
| employee_id | Unique business key (`EMP00001`) |
| first_name, last_name | Indexed jointly for name sort |
| email | Unique |
| country, department | Filtered/grouped frequently |
| designation | Free text role |
| salary | Numeric(12,2), indexed |
| currency | ISO code |
| joining_date | Date |
| created_at, updated_at | Server timestamps |

**Indexes:** country, department, salary, (country, department), (last_name, first_name), unique on employee_id and email.

Aggregations for dashboard/analytics run as single SQL statements with `COUNT` / `AVG` / `SUM` / `CASE` buckets — no N+1 patterns.
