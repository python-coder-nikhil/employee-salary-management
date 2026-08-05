# Employee Salary Management System — Requirements

## Goal

Give HR managers a fast, reliable way to understand salary spend across a large workforce — browse employees, spot distribution patterns, and answer common compensation questions without exporting spreadsheets or waiting on analysts.

## Scope

A web application for organizations with ~10,000 employees. Covers employee records (CRUD), a summary dashboard, salary analytics, and a natural-language “Ask HR Questions” interface backed by rule-based parsing (no external LLM).

## User Persona

**Priya, HR Manager** — Reviews compensation fairness and budget by country and department. Comfortable with dashboards and filters; not a SQL user. Needs answers in seconds during planning meetings.

## Features

- **Dashboard** — Headcount, countries, departments, salary aggregates, and distribution charts
- **Employees** — Paginated list with search, filters, sort; create / edit / delete; detail view
- **Salary Insights** — Averages and rankings by country/department, top/bottom earners, threshold queries, comparisons
- **Ask HR Questions** — Natural-language queries mapped to analytics (e.g. “average salary in India”, “top 10 highest paid”)

## Assumptions

- Single organization; no multi-tenancy
- One currency field per employee (no FX conversion at query time)
- SQLite is acceptable for assessment scale (~10k rows)
- No authentication for this assessment (HR-facing internal tool assumption)
- Seeded data is synthetic but distribution-shaped like a real workforce

## Out of Scope

- AuthN / AuthO, roles, audit trails
- Payroll runs, tax, benefits
- Real-time collaboration or notifications
- Mobile native apps
- LLM / external AI APIs
- Multi-currency normalization

## Trade-offs

| Choice | Why |
|--------|-----|
| SQLite | Zero-ops local DB; enough for 10k rows with indexes |
| Layered FastAPI (api → service → repository) | Clear boundaries, easy to test, avoids fat controllers |
| Rule-based Ask | Predictable, free, demos product thinking without API keys |
| React + MUI | Familiar HR-tool look; speeds consistent UI without custom design system |
| Client pagination via API | Keeps payloads small; indexes make filters cheap |

## Reasoning

The product value is **insight latency**: HR should open the app and immediately see totals, then drill into people or ask a question. Architecture favors simple, indexed SQL aggregations over heavy analytics engines. The Ask feature is intentionally constrained so reviewers can see intent parsing and mapping to real queries — not a chatbot wrapper.

## Future Improvements

- Auth and role-based access
- Soft deletes and change history
- Cached dashboard snapshots for larger datasets
- Export to CSV / PDF
- Richer Ask coverage and clarification prompts
- Postgres when concurrency and size grow
