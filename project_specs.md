# Project Specifications: Skills-Based Candidate Screening Agent

## 1. Product Overview
The **Skills-Based Candidate Screening Agent** replaces brittle ATS keyword filters and opaque LLM scores with a transparent, taxonomy-grounded, deterministic candidate evaluation workspace. It maps job descriptions and resumes to standardized labor-market skills taxonomies (O*NET / ESCO), separates verified execution evidence from keyword stuffing, computes reproducible fit scores in application code, and surfaces actionable skill gaps and interview probe questions.

---

## 2. User Inputs
- **Job Requisitions & Descriptions:** Pre-loaded or custom job requisitions with normalized target skills mapped to canonical O*NET / ESCO taxonomy codes.
- **Skill Weightings:** Interactive per-skill weight toggles (`Essential` = 2×, `Preferred` = 1×, `Ignored` = 0×) that immediately recalculate candidate fit scores.
- **Candidate Resumes:**
  - Tier 1: Synthetic candidate dataset (16 candidates across 2 requisitions and 4 archetypes) plus pasted raw resume text in the Local Resume Sandbox.
  - Tier 2: Single pasted resume or multi-resume batch upload (`.txt`, `.md`, `.json`, up to 10 resumes).
- **Filters & Search:** Archetype filter pills (`All Candidates`, `Non-Traditional Gems`, `Score ≥ 75%`) and live text search across candidate names, titles, and skills.
- **Recruiter Audit & Overrides (Tier 3):** Human-in-the-loop approval/dispute actions on AI-extracted skill evidence with mandatory rationale notes.

---

## 3. Workflows by Tier
- **Tier 1 (MVP 1 — Zero-Config Local Screening):**
  - Immediate out-of-the-box recruiter workspace using local TypeScript mock data.
  - Deterministic score calculation (`calculateCandidateFit`) with live skill-weight toggling.
  - Explainable Candidate Audit Drawer showing matched skills, match types (`Verified Evidence`, `Transferable / Adjacent`, `Keyword-Only`), verbatim resume quotes, missing skill gaps, suggested interview probe questions, and a raw resume inspector with highlighted evidence spans.
  - Local Resume Sandbox for pasting raw resume text and testing rule-based evidence vs. keyword-only detection.
- **Tier 2 (MVP 2 — Live Taxonomy & Structured LLM Extraction):**
  - Server-side O*NET Web Services v2 lookup (`/api/taxonomy/search`) with bundled local ESCO fallback (`src/data/esco_subset.json`).
  - `POST /api/screen-candidate` using Gemini or OpenAI structured JSON outputs + Zod validation feeding into `calculateCandidateFit()`.
  - Concurrent batch queue processing with per-candidate progress states and skeleton loaders.
- **Tier 3 (Enterprise Scaling):**
  - Supabase / PostgreSQL persistence with Row-Level Security (RLS) and Role-Based Access Control (`admin`, `recruiter`, `hiring_manager`).
  - Immutable compliance `audit_logs`, human-in-the-loop override logging, and structured CSV/JSON compliance audit export.
  - Executive Talent Intelligence analytics dashboard (Recharts) and keyboard shortcuts (`j`/`k`, `e`, `Cmd/Ctrl + K`).

---

## 4. Tech Stack & Design System
- **Frontend:** Vite, React, TypeScript (strict mode, zero `any`), Tailwind CSS, Lucide-React.
- **Design System:** Strictly adheres to **The Soft & Organic ("Sunlit Linen Journal")** specification (`instructions/design.md`)—Warm Alabaster (`#FAF8F5`) canvas, Warm Linen (`#F3EFEA`) sidebar, Deep Warm Charcoal (`#2C2825`) text, Muted Sage (`#5C7457`) and Warm Terracotta (`#C96A4B`) accents, `Playfair Display` + `DM Sans` + `IBM Plex Mono` typography, `rounded-3xl` cards, `#EAE4DC` hairline borders, and diffuse warm shadows.
- **Package Manager:** `pnpm` exclusively.
- **Backend / AI / Data (Tiers 2–3):** Server-side API routes, O*NET Web Services v2 / ESCO dataset, Gemini / OpenAI APIs via `.env`, Supabase / PostgreSQL, Recharts.
- **Deployment:** Local development first; Vite static builds configured for GitHub Pages (`gh-pages`).

---

## 5. Expected Outputs
- Ranked candidate list with deterministic Fit Scores (0–100%), Essential Skill Coverage ratios, and archetype badges.
- Explainable Audit Drawer with exact score formula, taxonomy-grounded skill matches, verbatim resume evidence quotes, highlighted raw resume view, missing skill gaps, and tailored interview probe questions.
- Compliance CSV/JSON audit bundles and executive talent analytics charts (Tier 3).

---

## 6. Data Storage
- **Tier 1:** Local TypeScript mock dataset (`src/data/mockScreeningData.ts`) and React client state.
- **Tier 2:** Server-side environment variables (`.env` / `.env.example`), local ESCO fallback (`src/data/esco_subset.json`), and stateless request/response pipelines.
- **Tier 3:** Supabase / PostgreSQL tables (`organizations`, `profiles`, `requisitions`, `requisition_skills`, `candidates`, `candidate_skill_audits`, `audit_logs`).

---

## 7. Deployment & Definition of Done
- **Deployment:** Local verification first; explicit user confirmation required before any `git push` or `pnpm run deploy` to GitHub Pages.
- **Definition of Done:**
  - All requested tier features build cleanly under strict `tsc --noEmit` and `pnpm run build` with zero errors.
  - Verified locally in the browser against all functional and `design.md` visual criteria.
  - Living documentation (`explainer.md` and `Prompts.md`) updated.

