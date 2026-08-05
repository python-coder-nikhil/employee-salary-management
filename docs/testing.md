# Testing

## Backend (pytest)

Location: `backend/tests/`

- In-memory SQLite with FastAPI dependency override
- Covers employee CRUD, validation (422), conflict (409), dashboard, analytics, and Ask intents
- Deterministic fixtures (fixed sample employees)

Run from repo root:

```bash
source .venv/bin/activate
PYTHONPATH=. pytest backend/tests -q
```

## Frontend (Vitest + Testing Library)

Location: `frontend/src/tests/`

- Format helpers
- Presentational components (StatCard, empty/error states)
- Ask page interaction with mocked API

```bash
cd frontend
npm test
```

## Principles

- Prefer behavior over implementation details
- Keep suites fast and isolated
- No coverage theater — each test guards a real regression risk
