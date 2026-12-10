# AI Freelance

**A freelance platform built for AI work.** Clients post machine learning, NLP and computer vision projects, compare proposals from vetted specialists, and pay as milestones get done. Freelancers sell ready-made AI services, track their assignments and get paid. Admins handle users and disputes, and managers get revenue and project reports.

Built by Group 66 for PUSL2019 (Information Management & Retrieval).

![Homepage](docs/homepage.jpg)

## App

SvelteKit + Tailwind/daisyUI, `mssql` driver, deployed on Netlify.

```bash
cd web-app
cp .env.example .env   # set DB_URL and SESSION_SECRET
npm install
npm run dev
```

**Demo accounts** (password `123@group6`)

| Role       | Email                          |
| ---------- | ------------------------------ |
| Freelancer | `nimal.perera@example.com`     |
| Client     | `tharindu.bandara@example.com` |
| Admin      | `ruwan.d@aifreelance.example.com` |
| Manager    | `kavindi.s@aifreelance.example.com` |

## Database

EER diagram: [PNG](docs/eer-diagram.png) · [PDF](docs/eer-diagram.pdf) · [draw.io source](docs/eer-diagram.drawio)

![EER diagram](docs/eer-diagram.png)

SQL Server / Azure SQL. Run `database/full.sql`, or `01`–`06` in order (`00_reset.sql` wipes it first).

| File | Contents |
| --- | --- |
| `01_create_tables.sql` | 15 tables: `USER`, `FREELANCER`, `CLIENT`, `ADMIN_STAFF`, `AI_CATEGORY`, `AI_SKILL`, `FREELANCER_SKILL`, `AI_SERVICE`, `PROJECT`, `PROJECT_SKILL`, `PROPOSAL`, `ASSIGNMENT`, `PAYMENT`, `REVIEW`, `DISPUTE` |
| `02_functions.sql` | `fn_PlatformFee`, `fn_FreelancerAvgRating`, `fn_OutstandingAmount` |
| `03_triggers.sql` | `trg_Assignment_AfterInsert`, `trg_Assignment_AfterUpdate`, `trg_Payment_InsteadOfInsert`, `trg_CompleteAssignment`, `trg_DisputeResolved` |
| `04_views.sql` | `vw_FreelancerProjectSummary`, `vw_ClientProjectSummary`, `vw_ProjectPaymentSummary`, `vw_AIServiceReport` |
| `05_stored_procedures.sql` | `sp_RegisterProject`, `sp_FindFreelancersBySkills`, `sp_RevenueReport` |
| `06_sample_data.sql` | Sample data |
| `07_sample_queries.sql` | Example queries |
