# Deployment

## Backend (Render)

1. Create a new **Web Service** from this repo
2. Root directory: repository root
3. Build command:

```bash
pip install -r backend/requirements.txt
```

4. Start command:

```bash
PYTHONPATH=. uvicorn backend.main:app --host 0.0.0.0 --port $PORT
```

5. Environment variables:

| Variable | Example |
|----------|---------|
| `DATABASE_URL` | `sqlite:///./employee_salary.db` |
| `CORS_ORIGINS` | `https://employee-salary-management-ten.vercel.app,http://localhost:5173` |

The API also allows any `https://*.vercel.app` origin via regex, so preview deployments work without env changes.

6. After first deploy, seed once (Render shell or one-off job):

```bash
PYTHONPATH=. python -m backend.seed.seed_employees
```

Note: Render’s free disk is ephemeral. For a durable demo, attach a persistent disk or switch `DATABASE_URL` to Postgres.

`backend/config.py` already reads `database_url` and `cors_origins` via pydantic-settings (env: `DATABASE_URL`, `CORS_ORIGINS`).

## Frontend (Vercel)

1. Import the repo in Vercel
2. Root directory: `frontend`
3. Build: `npm run build`
4. Output: `dist`
5. Env:

| Variable | Value |
|----------|-------|
| `VITE_API_URL` | `https://your-backend.onrender.com` |

## Local parity

```bash
# API
source .venv/bin/activate
PYTHONPATH=. uvicorn backend.main:app --reload --port 8000

# UI
cd frontend && npm run dev
```

Dev UI proxies `/api` → `http://127.0.0.1:8000`.
