# VerityAI

VerityAI is an evidence-first news and misinformation analysis prototype built for a college AI Club demonstration. It separates factual claims from opinions, highlights language patterns worth examining, and communicates uncertainty instead of treating a warning as a verdict.

The app is fully usable in demo mode without paid APIs. Four classroom examples demonstrate different verification outcomes. Their results are explicitly simulated and have no source links. Content submitted by users without configured evidence services remains unverified.

## Features

- React, Vite, TypeScript, Tailwind CSS, React Router, Lucide, and Recharts.
- FastAPI, Pydantic, SQLAlchemy, and persistent SQLite storage.
- Paste an article, social post, or forwarded message, or request a safe fetch of a public article URL.
- Extract likely factual claims and separate apparent opinions or predictions.
- Explain warning indicators independently from claim verification.
- Optional Tavily web search and OpenAI-compatible evidence comparison.
- Report history, search/filter, deletion, printable PDF export, source library, and dashboard charts.
- Optional account registration/sign-in with salted PBKDF2 password hashes and signed session tokens.
- Media-literacy lessons, a quiz, saved quiz scores, and a rule-based explanation assistant.
- Responsive layouts and a light/dark theme.

## Requirements

- Node.js 20+ and npm.
- Python 3.10+.

## Run locally

Open two terminals in the project folder.

### 1. Start the API

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
python -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000 --env-file .env
```

The API health check is at `http://127.0.0.1:8000/api/health`; interactive API documentation is at `http://127.0.0.1:8000/docs`.

### 2. Start the frontend

```powershell
npm.cmd install
npm.cmd run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`). Vite proxies `/api` requests to the local FastAPI service.

Reports, claims, evidence, accounts, and quiz results are stored in `backend/verityai.db` by default. The database is created on first API startup and is excluded from Git.

## Demo workflow

1. Open **Analyze content**.
2. Select one of the four entries in **Load sample article…**.
3. Submit the sample and explore the saved report, claim statuses, warning section, and print/PDF action.
4. Analyze custom pasted text. Without integrations, factual claims will remain **Insufficient evidence**; opinion-like statements are identified separately.
5. View previous reports in **Analysis history**, search or filter, and delete them.
6. Try the Media Literacy quiz and ask the explanation assistant a question.

The sample verdicts are simulations for demonstrating the interface, not real fact checks. In particular, demo sources are not fabricated to make a sample appear verified.

## Optional integrations

The app works without integration keys. Copy `.env.example` to `.env`, add keys, and start FastAPI with the `--env-file .env` option shown above:

- `TAVILY_API_KEY` retrieves source titles, excerpts, and links for extracted claims.
- `OPENAI_API_KEY` enables comparison of retrieved excerpts with a claim and generated explanations. `OPENAI_MODEL` defaults to `gpt-4o-mini`.

Search results are not themselves proof. Without both search results and an AI comparison, claim statuses remain insufficient and the report asks users to inspect original sources. Retrieved text is treated as untrusted input. Do not put secret keys in frontend environment variables or commit `.env`.

For a deployed environment, set a unique `AUTH_SECRET`, configure `CORS_ORIGINS` to the frontend origin, and use HTTPS. The local demo secret is not suitable for deployment. Configure persistent storage and review your hosting provider's data-retention policy before using real or sensitive submissions.

### Public demo deployment

The repository includes a Dockerfile and Render Blueprint. Use **[Deploy VerityAI to Render](https://render.com/deploy?repo=https://github.com/likhithr306-jpg/VerityAI)** or sign in to Render and choose **New + → Blueprint**. Render will build the frontend and API into one service and generate an `AUTH_SECRET`. A Render account and confirmation of its deployment terms are required; this repository does not contain a hosted service URL yet. The free Render filesystem is ephemeral, so its SQLite data may reset when the service is replaced; use a persistent disk/database if you need durable hosted reports. The local SQLite database remains persistent across local restarts.

## Safe URL fetching

URL analysis accepts only public HTTP(S) hosts, rejects hosts resolving to non-public IP addresses, refuses redirects, limits response size and time, and extracts readable HTML/plain text without executing page scripts. Pages behind sign-in or other restrictions are not bypassed. If a page cannot be fetched, paste its text instead.

## Repository layout

```text
backend/
  engine.py       Claim extraction, warning rules, safe fetching, optional services
  main.py         FastAPI endpoints and report workflow
  models.py       SQLAlchemy database models
src/
  App.tsx         Application pages and UI
  api.ts          Shared API client and report types
  styles.css      Responsive design system and theme styles
```

## Checks

```powershell
npm run build
python -m compileall backend
```
