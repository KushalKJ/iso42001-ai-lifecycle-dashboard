# ISO/IEC 42001 AI Lifecycle Dashboard

A single-page dashboard for tracking an AI management system (AIMS) against ISO/IEC 42001:2023 across the AI system lifecycle. No build step, no dependencies.

> **All data in this repo is fictional sample data** for demonstration. It is not from any employer or real organisation.

## What it shows
- AI systems by lifecycle stage (plan, design, data, build, verify, deploy, operate, retire)
- Annex A control-area coverage (A.2 to A.10)
- Management system clause readiness (clauses 4 to 10)
- AI system register with risk tier, impact assessment status, control coverage, open nonconformities and next review (filter by risk tier)
- Nonconformity log with severity, status and due dates

## Run it
Open `index.html` in a browser. To use your own data, edit `data.js`.

## Data fields
`systems[]`: name, owner, stage, risk (High/Medium/Low), impact (Complete/In progress/Not started), controls (0-100), ncs, review (YYYY-MM-DD). `annexA[]` and `clauses[]`: id, name, pct. `nonconformities[]`: id, system, clause, severity, status, due.

## Publish on GitHub Pages
Settings, Pages, deploy from the `main` branch root.

## Licence
MIT
