# AI Compliance Dashboard (ISO/IEC 42001, EU AI Act, NIST AI RMF)

A small web app for tracking AI systems against three AI compliance frameworks:

- **ISO/IEC 42001:2023**: management system clauses 4 to 10 and Annex A controls A.2 to A.10
- **EU AI Act** (Regulation (EU) 2024/1689): key obligations such as AI literacy, prohibited practices, risk classification, the high-risk requirements (Art. 9 to 15 and 17), deployer duties, transparency, post-market monitoring and incident reporting
- **NIST AI RMF 1.0**: the Govern, Map, Measure and Manage functions and their categories

You choose which frameworks each AI system is managed under, record how complete it is against each one, and score each framework's requirements. The dashboard works out completion percentages, risk scores and overdue items for you.

It is a single page with no build step, no server and no dependencies. It starts empty, so there is no sample or personal data in this repo.

## Features

### Home
- Summary tiles: number of AI systems, high-risk systems, average AI system completion, open and overdue nonconformities, open high risks, and reviews due in the next 30 days.
- AI systems by lifecycle stage.
- **Framework completion:** one bar per framework, showing the average of its requirement scores and how many systems use it.
- **Average AI system completion by framework:** the average completion % across the systems managed under each framework.
- **Requirement detail:** pick a framework to see every requirement's score, grouped (for example clauses and Annex A, or Govern, Map, Measure and Manage).
- Bars are red below 60% and amber below 75%.
- **Risk heat map:** a 5 x 5 grid of likelihood against impact, coloured by risk level, with each open or monitored risk placed in its cell. Closed risks are hidden.
- A getting-started guide that shows while the dashboard is empty.
- **Dropdown options manager.** Add or remove the choices used in the forms:
  - lifecycle stages
  - impact assessment statuses
  - risk treatments and risk statuses
  - nonconformity severities and statuses
  - training statuses and training areas

  Risk tiers (High, Medium, Low) are fixed because the risk scoring uses them. Removing an option does not change records that already use it.

### AI systems
- Add, edit and delete AI systems: name, owner, lifecycle stage, risk tier, impact assessment status and next review date.
- **Choose the compliance frameworks** each system is managed under (ISO/IEC 42001, EU AI Act, NIST AI RMF, or any combination) and enter its completion % for each.
- The register shows each framework with its % and an overall completion (the average across the system's frameworks).
- Filter by risk tier and by framework.
- Open nonconformities are counted for each system automatically.
- Past review dates are flagged in red.
- Renaming a system updates the risks and nonconformities linked to it.

### Risks
- Risk register with title, linked system (or organisation-wide), likelihood (1 to 5), impact (1 to 5), treatment, owner, status, next review and notes.
- Score is likelihood x impact: High at 15 or more, Medium at 8 to 14, Low below 8.
- Sorted by score, highest first. IDs are assigned automatically (R-001, R-002, ...).

### Nonconformities
- Log nonconformities against an AI system with the framework, the requirement (clause, article or category), severity, status and due date.
- Overdue items are flagged in red and sorted to the top.
- Closed items are hidden unless you tick **Show closed**.
- **Corrective action tracking:** record the root cause, corrective action, action owner and the date the fix was verified. A closed nonconformity with no verification date is flagged "Not verified".
- IDs are assigned automatically (NC-001, NC-002, ...).

### Frameworks
- One section per framework with every requirement listed by reference (for example `A.6`, `Art. 14`, `MP-4`).
- Type a completion % for each requirement. Group totals, framework totals and the Home charts update straight away.
- Each section shows how many AI systems use that framework.
- **Statement of Applicability:** untick **Applies** on any requirement (an ISO 42001 Annex A control, an EU AI Act article that doesn't apply to your role, and so on) and record why. Excluded requirements drop out of the group, framework and Home completion percentages, and show as not applicable on Home.
- **Evidence:** add a link or reference for each requirement, for example a policy, test report or log. Web links get an Open link. Only http and https links are made clickable.
- Add notes or a justification for any requirement.

### Training projects
- Track a training or upskilling plan, for example a weekly compliance project programme.
- Each project has a week, optional code, title, area, status, due date, fixes from review and an interview question.
- Grade each deliverable from 1 to 5 on accuracy, evidence quality, completeness and clarity. The average is calculated.
- Tiles show projects reviewed, projects in progress, the average grade and overdue projects.

### Your data
- Everything you enter is saved in your own browser (localStorage). Nothing is sent anywhere.
- **Export data.js** downloads a backup of everything.
- **Import** loads a backup file you exported earlier.
- **Clear all data** resets the dashboard to empty.
- Data saved by an earlier version (with ISO 42001 control coverage per system) is moved into the new format automatically.
- Deleting asks you to click twice, so nothing is removed by accident.

### General
- Works in light and dark mode, and on phones.
- Plain HTML, CSS and JavaScript in two files: `index.html` and `data.js`.

## Run it
Download or clone the repo and open `index.html` in a browser. To host it, see below.

## Keeping your data private
Your entries stay in the browser you used. Another browser or device starts empty until you import a backup.

If you use the dashboard for real work, **don't commit your exported `data.js` to a public repo**. Keep the backup somewhere private. The `data.js` in this repo is an empty template, so the hosted page starts empty for everyone.

## Starting template (`data.js`)
`data.js` sets the starting dropdown options and the requirement lists for the three frameworks, all at 0%. The record lists are empty. If you edit this file, the changes appear for anyone who opens the page for the first time, or after **Clear all data**.

Data fields:
- `systems[]`: name, owner, stage, risk (High/Medium/Low), impact, review (YYYY-MM-DD), frameworks (list of framework ids), completion (framework id to 0 to 100)
- `risks[]`: id, title, system, likelihood (1 to 5), impactScore (1 to 5), score, treatment, owner, status, review, notes
- `nonconformities[]`: id, system, framework, clause (the requirement reference), severity, status, due, rootCause, action, actionOwner, verified
- `training[]`: id, week, code, title, area, status, due, acc, evi, comp, clar (1 to 5), fixes, interview
- `frameworks[]`: id (`iso42001`, `euaiact`, `nistrmf`), name, short, groups[] of { name, items[] of { id, name, pct, applies (false to exclude), evidence, justification } }. You can add requirements to a group, or a new framework with its own groups, by editing this file.
- `options`: the dropdown lists described above

## Publish on GitHub Pages
In the repo, go to Settings, then Pages, and deploy from the `main` branch root.

## Disclaimer
Requirement names are short paraphrases that follow the structure of ISO/IEC 42001:2023, the EU AI Act and the NIST AI RMF 1.0. Check the official texts for exact wording. Which EU AI Act articles apply depends on your role (provider, deployer and so on) and the system's risk class. Percentages and scores are your own assessment, not an audit result, certification or legal advice.

## Licence
MIT
