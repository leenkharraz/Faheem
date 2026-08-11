# Faheem (فهيم)

An AI-powered classroom performance analysis platform that transforms assessment data into actionable learning insights, student support groups, and intervention plans.

Live Demo: https://faheem-nine.vercel.app

## Overview

Teachers who receive assessment results for a class of 30+ students face a slow, error-prone manual task: spotting who is struggling, which skill gap is shared across the class, and which students need the same kind of support — even though the data itself already contains the answer.

Faheem takes raw per-student assessment scores (five math skills: algebra, geometry, fractions, equations, statistics) and turns them into a structured classroom analysis: shared and individual learning gaps, per-student support classification, grouped support recommendations, and a prioritized intervention plan for the teacher.

The project is built with an Arabic-first, RTL interface (the entire UI, including the demo dataset and AI-generated content, is in Arabic), targeting teachers of Arabic-speaking classrooms.

What makes it technically interesting is the split between deterministic computation and AI reasoning (see Technical Highlights) and the use of Gemini's structured output mode with server-side schema validation, rather than free-form chat text.

## Key Features

- CSV upload of student assessment results, with column and value validation and per-row error reporting
- Built-in demo dataset (38 students) for instant, no-file trial of the tool
- Class-wide analytics: student count, class average, per-skill averages
- AI-identified shared learning gaps across the class, ranked by severity
- Per-student support-need classification (high / medium / low) with a stated reason grounded in that student's scores
- Automatically suggested student support groups for students sharing the same learning gap
- Actionable teaching recommendations tied to specific gaps
- A prioritized intervention action plan (linking each action to the number of students it affects)
- Searchable, filterable student table (by name, by support-need level)
- Per-student detail view showing individual scores, risk classification, and group assignment

## How It Works

```mermaid
flowchart LR
  A[CSV Upload / Demo Data] --> B[Deterministic Analytics]
  B --> C[Gemini Structured Analysis]
  C --> D[Learning Gaps]
  C --> E[Student Risk Classification]
  D --> F[Support Groups]
  E --> F
  F --> G[Prioritized Intervention Plan]
```

1. **Upload results** — upload a CSV file or load the built-in demo dataset (38 students).
2. **Deterministic analytics run first** — student count, class average, and per-skill averages are computed in plain code.
3. **Gemini analyzes the class** — the full dataset and computed averages are sent to Gemini, which returns a structured JSON analysis (class summary, weak topics, per-student risk, support groups, recommendations, action plan).
4. **Dashboard renders the result** — class metrics, a skill chart, shared weak topics, support groups, a searchable student risk table, and a prioritized action plan.

## Technical Highlights

**Deterministic vs. AI reasoning — a deliberate architectural split:**

- **Deterministic (plain TypeScript, `src/lib/analytics.ts`)**: student count, class average, per-skill averages, and each student's overall score. These are simple arithmetic and do not require a language model.
- **AI reasoning (Gemini, `src/lib/gemini.ts`)**: interpreting learning patterns, classifying each student's support need, grouping students by shared weakness, generating recommendations, and building the prioritized intervention plan. These require judgment/reasoning over the data rather than arithmetic.

**Gemini structured output**: the app calls `gemini-3.5-flash-lite` via the official `@google/genai` SDK with `responseMimeType: "application/json"` and an explicit `responseSchema` describing the full analysis shape (class summary, weak topics, student risk, student groups, recommendations, action plan). This constrains the model to return schema-conforming JSON rather than free-form chat text.

**Server-side AI calls only**: the Gemini API key is read from `process.env.GEMINI_API_KEY` inside `src/lib/gemini.ts` and is only ever used in the `POST /api/analyze` Next.js Route Handler — it is never sent to or accessible from the browser.

**Response validation**: Gemini's JSON response is parsed and validated server-side against a Zod schema (`src/lib/validation.ts`) before being returned to the client. If validation fails or the Gemini call errors, the API returns a JSON error response instead of forwarding unverified data.

**API request validation**: incoming requests to `/api/analyze` are validated with a separate Zod schema (1–200 students, scores constrained to 0–100) before any processing happens.

**Client-side error handling**: if analysis fails (network error, invalid Gemini response, missing API key), the UI shows an explicit error message with a retry button rather than failing silently or showing a broken page.

**CSV parsing**: a small hand-written CSV parser (`src/lib/csv.ts`) handles quoted fields, validates required columns, flags missing/duplicate student IDs, and validates each score is numeric and within 0–100, reporting errors per row.

**Privacy behavior**: uploaded student data is sent to the server only to run the current analysis and is not persisted in a database. The analysis result and student data are cached in the browser's `sessionStorage` only, so the dashboard can be displayed after the API call. No student data is written to server logs. The bundled demo dataset is entirely fictional.

**Arabic / RTL**: the app is Arabic-first — `<html lang="ar" dir="rtl">` — including layout direction, typography (Tajawal font), and all UI copy, the demo dataset, and the AI system prompt/output language. This is a single-language RTL interface, not a language switcher.

## Tech Stack

**Frontend**
- Next.js 16 (App Router, Turbopack)
- React 19
- TypeScript
- Tailwind CSS v4
- Recharts (skill performance chart)
- lucide-react (icons)

**Backend**
- Next.js Route Handlers (`/api/analyze`)
- Server-only environment variable for the Gemini API key

**AI**
- Gemini API via `@google/genai`, model `gemini-3.5-flash-lite`
- Structured output (`responseSchema`) instead of free-form chat

**Validation**
- Zod, used both for the incoming API request and for validating Gemini's response before it reaches the client

**Deployment**
- Vercel

## Getting Started

```bash
npm install
cp .env.example .env.local   # add your own Gemini API key
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other useful commands (from `package.json`):

```bash
npm run lint     # ESLint
npx tsc --noEmit # TypeScript check
npm run build    # production build
npm run start    # run the production build
```

### Environment Variables

Create a `.env.local` file in the project root:

```
GEMINI_API_KEY=your_gemini_api_key_here
```

The key is only read server-side, inside `src/lib/gemini.ts`, and is never exposed to client code.

## Project Status

This is a working single-path prototype covering the full flow: upload/demo data → deterministic analytics → Gemini structured analysis → dashboard (weak topics, support groups, student risk table, action plan). It is deployed and functional at the live demo URL above.

Not implemented (explicitly out of scope for this version): persistence of past analyses (no database — everything is per-session via `sessionStorage`), LMS integration, tracking performance across multiple assessments over time, linking a question bank to analysis output, automatic re-assessment after an intervention, school-wide analytics, and multi-modal input (e.g. scanned images). These are potential future directions, not implemented features.

## Author

Leen Kharraz
Software Engineering
