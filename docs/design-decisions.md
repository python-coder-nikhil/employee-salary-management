# Design Decisions

## Layered backend

Routes stay thin. Services own rules (duplicate email, auto `employee_id`). Repositories own queries. This keeps pytest focused: services and repositories can be exercised through the API with an in-memory SQLite override without spinning UI.

## SQLite for the assessment

Ten thousand rows fit comfortably. WAL mode and targeted indexes keep list/filter and dashboard endpoints snappy on a laptop. Moving to Postgres later is mostly a connection-string change.

## Local currency values

Seeded salaries use country-local currencies so the dataset feels realistic. The UI formats with the row’s currency. Cross-country numeric averages are still useful for demos but are not FX-normalized — called out as a product limitation rather than hidden.

## Rule-based Ask

An LLM would need keys, cost money, and make answers non-deterministic. Pattern matching to existing analytics endpoints shows product thinking: HR questions map to known intents with clear fallback examples.

## React Query

Employee lists invalidate after create/update/delete so the dashboard and analytics do not drift. `placeholderData: keepPreviousData` avoids table flicker while paging.

## MUI + Recharts

MUI covers dense HR workflows (tables, dialogs, forms). Recharts covers bar/pie/line without a heavy charting stack.
