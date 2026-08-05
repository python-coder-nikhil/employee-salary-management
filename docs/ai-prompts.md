# AI Prompts Used During Development

This project used AI assistance as a pair-programming aid. The submission was reviewed and shaped like a normal engineering effort: architecture first, then incremental implementation, then tests and docs.

## Why AI was used

- Accelerate boilerplate for FastAPI routers, React Query hooks, and MUI layout
- Draft first-pass documentation and a demo script
- Suggest regex intents for the Ask feature

## Important prompts (paraphrased)

1. **Requirements / scope** — “Write a one-page requirements doc for an HR salary management system with dashboard, CRUD, analytics, and rule-based Ask. No auth, SQLite, 10k employees.”
2. **Backend architecture** — “Design a FastAPI layered app (api/services/repositories/models/schemas) with employee CRUD, dashboard aggregates, and analytics. Prefer clean naming and no comment noise.”
3. **Seed realism** — “Generate a Faker seed for 10k employees with weighted countries/departments and believable salary ranges; batch inserts.”
4. **Ask parser** — “Implement rule-based NL parsing for average-by-country, top salaries, department spend, and threshold queries without an LLM.”
5. **Frontend** — “Build React + Vite + MUI pages for dashboard, employees (search/filter/sort/pagination), analytics charts, and Ask HR Questions.”
6. **Tests** — “Add focused pytest API tests and Vitest/RTL component tests; keep them deterministic.”
7. **Docs** — “Write architecture, trade-offs, performance, testing, deployment, and an honest AI usage note.”

## What AI generated

- Initial folder layout and many first drafts of modules
- Chart wiring with Recharts
- Documentation skeletons

## What was manually reviewed / changed

- Salary distribution SQL `CASE` expression (fixed open-ended upper bucket)
- React Query v5 `placeholderData: keepPreviousData` (not deprecated `keepPreviousData` flag)
- Ask intent ordering so “lowest paid department” does not collide with “lowest paid employees”
- Seed currency/salary ranges and department multipliers for realism
- Removed verbose comments and unused form select complexity
- Git history organized as incremental commits rather than one dump
- Deployment notes called out SQLite ephemeral disk limits on free PaaS

## What was not automated

- Final product naming (CompasHR)
- Trade-off honesty around FX and auth
- Test fixture dates (SQLite requires `date` objects)
- Quality gate: run tests, seed, and lint locally before submission
