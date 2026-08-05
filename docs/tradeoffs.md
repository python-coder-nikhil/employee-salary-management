# Trade-offs

| Decision | Benefit | Cost |
|----------|---------|------|
| SQLite | Simple deploy, fast local setup | Limited concurrent writes; not ideal for multi-instance production |
| No auth | Faster demo focus on HR workflows | Not production-safe for real employee PII |
| Rule-based Ask | Free, predictable, testable | Narrow language coverage vs an LLM |
| Single employees table | Simple schema, fast queries | Denormalized country/department strings vs lookup tables |
| Currency per row without FX | Realistic seed data | Cross-country salary averages are not apples-to-apples |
| Soft delete omitted | Simpler CRUD | No recovery path without backups |
| Vite proxy in dev | No CORS friction locally | Production needs explicit `VITE_API_URL` + CORS origins |

These choices optimize for a clear assessment narrative: architecture quality, query performance at 10k rows, and a usable HR product surface — not enterprise identity or payroll compliance.
