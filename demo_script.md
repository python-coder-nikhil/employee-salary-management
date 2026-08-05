# Demo Script (3–5 minutes)

## Opening (20–30s)

Hi — this is CompasHR, an employee salary management system built for an HR manager who needs quick answers across about ten thousand people. The goal wasn’t a flashy chatbot; it was a solid product surface: browse people, see spend patterns, and ask common compensation questions without waiting on a spreadsheet.

## Problem (20s)

Compensation reviews usually mean exporting CSV files, pivoting in Excel, and hoping the filters are right. At ten thousand employees that gets slow and error-prone. CompasHR keeps the live dataset queryable with indexed SQL and a UI that HR can actually use in a meeting.

## Architecture (40–50s)

It’s a straightforward two-tier setup. React and Material UI on the front, FastAPI on the back, SQLite underneath. The API is layered — routers, services, repositories — so validation and SQL stay separated. Indexes sit on country, department, and salary because those are the axes HR cares about. I’ll show the docs briefly: architecture diagram, design decisions, and trade-offs, including why we skipped auth for this assessment and why Ask is rule-based instead of an LLM.

## Features walkthrough (90–120s)

**Dashboard** — headcount, countries, departments, average / high / low salary, plus salary and country distribution charts. These come from aggregate queries, not loading every row into Python.

**Employees** — paginated table, search, country and department filters, salary range, sorting. Open a person, edit, create, delete. Standard CRUD with proper status codes — 422 on bad input, 409 on duplicate email.

**Salary Insights** — averages by country and department, highest and lowest spend departments, top and bottom earners, distribution as a line chart.

## Ask HR Questions (40–50s)

This page is the product twist. Type something like “What is the average salary in India?” or “Which department spends the most on salaries?” or “How many employees earn above 100000?” A small parser maps phrases to intents and reuses the same analytics repository. If it doesn’t understand, it returns examples instead of hallucinating.

## Testing & deployment (30–40s)

Backend tests cover CRUD, validation, analytics, and Ask intents against in-memory SQLite. Frontend tests cover format helpers, UI states, and the Ask interaction with a mocked API. Deployment notes are in the docs — backend on Render, frontend on Vercel, with CORS and `VITE_API_URL` wired up. README has install, seed, run, and test commands.

## Close (15–20s)

That’s CompasHR: clean architecture, realistic seed data, focused tests, and an Ask feature that demonstrates product thinking without external AI dependencies. Happy to walk through any part of the code in more detail.
