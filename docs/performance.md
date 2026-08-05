# Performance

## Targets

With 10,000 seeded employees on SQLite:

- Paginated employee list (page size 20) returns in well under 100ms locally
- Dashboard and analytics use aggregate SQL, not Python loops over full tables
- Seed completes in a few seconds via batched bulk inserts

## Techniques

1. **Indexes** on `country`, `department`, `salary`, composite `(country, department)`, and name columns
2. **Pagination** enforced server-side (`page`, `page_size` capped at 100)
3. **Single-query aggregates** for dashboard KPIs (`COUNT`, `AVG`, `MIN`, `MAX`, distinct counts)
4. **CASE buckets** for salary distribution instead of fetching all salaries
5. **SQLite WAL** for better concurrent read behavior during local API + UI use
6. **React Query caching** to avoid refetching unchanged dashboard data on every navigation

## Avoided pitfalls

- No ORM lazy-load loops for analytics
- Filters applied in SQL before `LIMIT`
- Ask intents reuse analytics repository methods rather than ad-hoc full scans beyond indexed salary filters
