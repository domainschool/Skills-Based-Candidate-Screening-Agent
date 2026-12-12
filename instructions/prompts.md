# Vibe-Coding Prompt Playbook: Skills-Based Candidate Screening Agent

Use these prompts sequentially inside your AI coding assistant (Claude Code, Cursor, Lovable, Antigravity, Bolt, etc.). Each tier builds cleanly on the previous milestone—verify the UI and behavior at the end of each tier before pasting the next prompt.

---

## Tier 1: MVP 1 — Zero-Config UI, Component Architecture & Local Mock Data

**Goal:** Get a working, interactive prototype running locally with zero external API keys, realistic candidate archetypes, deterministic fit-score math, and explainable skill-gap drilldowns.

### Prompt 1.1 — App Scaffold & Core Layout

```text
Build a clean, modern React + TypeScript + Tailwind CSS application (using Vite or Next.js App Router) called "Skills-Based Candidate Screening Agent".

Do NOT connect any external APIs, databases, or authentication yet. Everything must work immediately out of the box using local TypeScript mock data arrays.

Create a responsive 3-column recruiter workspace layout:
1. Top Header Bar: App title, active Job Requisition selector dropdown, and quick KPI summary pills (Total Applicants, High-Fit Transferable Talent, Avg Fit Score).
2. Left Sidebar (Requisition & Target Skills Panel):
   - Displays the selected Job Description summary.
   - Lists normalized target skills mapped to canonical taxonomy IDs (using realistic O*NET / ESCO style codes and preferred labels), grouped into "Essential Skills" (weight 2x) and "Preferred / Optional Skills" (weight 1x).
   - Allow recruiters to toggle any skill between Essential, Preferred, or Ignored and immediately recalculate candidate scores in client state.
3. Center Feed (Ranked Candidate List):
   - Displays candidate cards sorted by Fit Score.
   - Each card shows: Candidate Name, Current/Prior Title, Archetype Badge (e.g., "Non-Traditional High-Fit", "Traditional Match", "Keyword-Stuffed / Low Evidence", "Partial Fit"), Overall Fit Score (0–100%), Essential Skill Coverage ratio, and Top Skill Gaps.
   - Include filter pills: "All Candidates", "Non-Traditional Gems", "Score >= 75%", and a search input.
4. Right Drawer / Detail Panel (Explainable Audit View):
   - Opens when clicking any candidate card.
   - Shows a transparent breakdown of:
     a) Matched Skills with canonical taxonomy label, match type ("Exact", "Transferable / Adjacent", "Weak / Unverified"), and the exact quoted evidence snippet from the resume.
     b) Highlighted Skill Gaps (missing essential/preferred skills) with suggested interview probe questions.
     c) Toggle to inspect the raw resume text with highlighted evidence spans.

```

### Prompt 1.2 — Realistic Synthetic Dataset & Deterministic Scoring Engine

```text
Create a rich local dataset in `src/data/mockScreeningData.ts` and a pure deterministic scoring function in `src/lib/scoringEngine.ts`.

1. Create 2 realistic Job Requisitions:
   - Role A: "Senior Data & Operations Analyst" (mix of SQL, data pipeline orchestration, stakeholder communication, KPI modeling, cloud IAM/governance).
   - Role B: "AI Product Operations Manager" (workflow automation, LLM evaluation, cross-functional product discovery, regulatory risk, SQL/analytics).

2. Create 8 synthetic candidates per requisition covering 4 distinct archetypes so students can test edge cases:
   - "Non-Traditional High-Fit": Career switcher (e.g., logistics/supply-chain coordinator or academic researcher) who doesn't use exact JD buzzwords but demonstrates strong transferable skills with quantified outcomes.
   - "Keyword-Stuffed / Low Evidence": Repeats every JD keyword in a skills block, but experience bullets lack concrete execution or metrics.
   - "Partial Fit (Clear Skill Gaps)": Strong core technical skills (e.g., Python/SQL) but clearly missing 2 essential domain/governance skills.
   - "Traditional Strong Fit": Direct industry background with verified evidence.

3. Implement `calculateCandidateFit(candidate, requisitionSkills)` in `src/lib/scoringEngine.ts`:
   - Calculate score deterministically in TypeScript (not AI text):
     * Verified Essential Skill = 1.0 * weight
     * Transferable/Adjacent Essential Skill = 0.75 * weight
     * Unverified Keyword-Only Claim = 0.25 * weight
     * Missing Skill = 0
   - Return exact numeric breakdown, matched skills array, gap array, and human-readable audit formula string so the UI displays how the score was computed.

```

### Prompt 1.3 — Interactive "Compare & Simulate Resume" Playground (Local State)

```text
Add a "Test Custom Resume (Local Sandbox)" modal/drawer to MVP 1 so users can paste any raw resume text and immediately test the local client-side rule matcher without an API key:
- Match pasted resume text against the active requisition's canonical skill labels and synonym arrays defined in `mockScreeningData.ts`.
- Detect whether a matched term appears inside an experience bullet with action/outcome verbs (counted as "Verified Evidence") vs. only in a comma-separated skills list (flagged as "Keyword-Only / Low Evidence").
- Append the newly scored candidate directly to the Center Feed state with a "Simulated" badge so the user can inspect their explainable breakdown and skill gaps right away.

```

---

## Tier 2: MVP 2 — Live Server-Side APIs, O*NET / ESCO Taxonomy Grounding & LLM Extraction

**Goal:** Upgrade from static local mock rules to a real full-stack AI pipeline: connect to the live O*NET Web Services API (and/or local ESCO taxonomy lookup) plus Gemini or OpenAI via secure server-side routes and environment variables (`.env`), complete with streaming/async loading skeletons.

### Prompt 2.1 — Secure Backend Setup, `.env` Configuration & O*NET / ESCO Taxonomy Service

```text
Upgrade the application to a full-stack architecture (Next.js App Router Route Handlers or Express/Fastify backend) with strict server-side secret handling.

1. Environment Variables:
   - Create `.env.example` and configure server-side reading for:
     * `LLM_PROVIDER` ("gemini" or "openai")
     * `GEMINI_API_KEY`
     * `OPENAI_API_KEY`
     * `ONET_API_KEY` (for O*NET Web Services v2 `X-API-Key` header)
   - Never expose API keys to client bundles (`NEXT_PUBLIC_` must NOT be used for keys).
   - Build a clean fallback mode: if `ONET_API_KEY` is missing, gracefully fall back to a bundled local ESCO JSON subset (`src/data/esco_subset.json`) and show a subtle status pill in the header ("Taxonomy: Live O*NET v2" vs "Taxonomy: Local ESCO Fallback").

2. Build `/api/taxonomy/search` (GET):
   - Query O*NET Web Services v2 endpoints using the `X-API-Key` header (include 200ms retry backoff on HTTP 429 rate limits) to search occupations, tasks, knowledge, skills, and abilities.
   - Normalize results into a unified `TaxonomyConcept` schema: `{ id, source: 'ONET' | 'ESCO', code, preferredLabel, category, description }`.
   - Add a "Taxonomy Explorer & JD Normalizer" drawer in the UI where recruiters can paste a raw Job Description, fetch live O*NET/ESCO skill concepts, and add them to the active requisition.

```

### Prompt 2.2 — Structured LLM Extraction Pipeline with Schema Validation

```text
Build a server-side endpoint `POST /api/screen-candidate` that implements a two-stage Retrieval-Augmented Classification & Extraction pipeline using Gemini or OpenAI structured outputs (JSON Schema):

1. Input: `{ jobDescription, targetTaxonomySkills, resumeText, candidateName }`.
2. Step 1 — Evidence & Claim Extraction (LLM):
   - Prompt the LLM to extract every skill claim from `resumeText` and map it ONLY to the provided `targetTaxonomySkills` IDs (preventing hallucinated skill names).
   - For each mapped skill, require the LLM to output:
     * `taxonomyId`: exact ID from the target list
     * `matchType`: `"verified_evidence"` | `"transferable_adjacent"` | `"keyword_only"`
     * `confidence`: number (0.0 to 1.0)
     * `evidenceQuote`: verbatim substring from `resumeText` supporting the claim
     * `reasoning`: 1-sentence explanation of why the evidence proves (or fails to prove) the skill
   - Also generate 1 targeted interview question for each missing essential skill.
3. Step 2 — Deterministic Scoring (Server-Side TypeScript):
   - Pass the validated LLM extraction JSON into our deterministic `calculateCandidateFit()` engine so the numeric Fit Score is 100% reproducible and auditable.
4. Error Handling:
   - Validate LLM output with Zod. If malformed, retry once with a repair prompt or return a structured error response.

```

### Prompt 2.3 — Async Queue Processing, Loading Skeletons & Batch Upload UX

```text
Upgrade the frontend screening workflow to handle asynchronous server-side LLM and taxonomy calls gracefully:

1. Replace the local-only sandbox modal with a "Screen New Candidate(s)" drawer supporting:
   - Single resume paste OR multi-resume batch upload (`.txt` / `.md` / `.json` files, up to 10 resumes at once).
2. Add realistic skeleton loading states (`CandidateCardSkeleton` and `AuditDrawerSkeleton` using Tailwind `animate-pulse`) while `/api/screen-candidate` requests are in flight.
3. Implement concurrent queue processing (e.g., concurrency limit of 2–3 requests at a time) with per-candidate progress indicators ("Extracting skills...", "Mapping to O*NET/ESCO...", "Scoring complete") so the UI updates progressively as each candidate finishes rather than blocking on the whole batch.

```

---

## Tier 3: Scaling for Enterprises — Persistent Database, Auth Guards, Analytics & Enterprise UX

**Goal:** Transform the working AI prototype into a multi-tenant, audit-ready enterprise Micro-SaaS with Supabase/PostgreSQL persistence, role-based middleware protection, Recharts analytics dashboards, and unified Dark Mode support.

### Prompt 3.1 — Supabase / PostgreSQL Schema & Persistent Repository Layer

```text
Add persistent database storage using Supabase (PostgreSQL) with clean server-side data access and full audit logging:

1. Generate SQL migration scripts (`supabase/migrations/001_init_screening_schema.sql`) with Row-Level Security (RLS) policies for:
   - `organizations` & `profiles` (roles: `admin`, `recruiter`, `hiring_manager`)
   - `requisitions` (title, department, raw_jd, status, created_by, org_id)
   - `requisition_skills` (requisition_id, taxonomy_id, taxonomy_source, preferred_label, weight_tier: 'essential' | 'preferred' | 'ignored')
   - `candidates` (id, requisition_id, full_name, archetype_tag, raw_resume_text, fit_score, essential_coverage_pct, scoring_version, created_at)
   - `candidate_skill_audits` (id, candidate_id, taxonomy_id, match_type, confidence, evidence_quote, reasoning, recruiter_override_status, override_note)
   - `audit_logs` (immutable compliance log recording every AI screening run, weight change, and human override with timestamp and user_id)

2. Replace volatile in-memory state with Server Actions / API routes backed by Supabase:
   - Persist new requisitions, screened candidates, and skill weight adjustments.
   - Add a "Human-in-the-Loop Override" feature in the Candidate Audit Drawer allowing recruiters to approve/dispute an AI skill match with a required reason note, saving to `candidate_skill_audits` and `audit_logs`.

```

### Prompt 3.2 — Middleware Route Guards, RBAC & Compliance Export

```text
Implement enterprise authentication and route protection:

1. Configure Next.js `middleware.ts` (or server auth guard) using Supabase Auth SSR:
   - Protect `/dashboard`, `/requisitions/*`, `/analytics`, and `/api/*` routes; redirect unauthenticated users to `/login`.
   - Enforce Role-Based Access Control (RBAC):
     * `recruiter` & `admin`: can create requisitions, run AI screening, edit skill weights, and log overrides.
     * `hiring_manager`: read-only access to ranked shortlists, evidence quotes, and interview probe guides (cannot alter scoring weights or delete audit logs).
2. Add a "Compliance & Audit Export" feature:
   - Allow exporting a requisition's complete screening report as a structured CSV or JSON audit bundle containing taxonomy IDs, deterministic score formulas, evidence quotes, and recruiter overrides—designed to support internal algorithmic hiring reviews.

```

### Prompt 3.3 — Executive Analytics Dashboard (Recharts) & Unified Dark Mode UX

```text
Add an Enterprise Talent Intelligence view and polish the entire UI for executive demos:

1. Create `/dashboard/analytics` using `Recharts` (`ResponsiveContainer`) with 3 interactive visualizations:
   - **Talent Pool Archetype Breakdown (BarChart):** Compares traditional applicants vs. non-traditional high-fit candidates surfaced by skills-based screening vs. traditional keyword matching.
   - **Top Requisition Skill Gaps (Horizontal BarChart):** Ranks the most frequently missing essential O*NET/ESCO skills across applicants to inform L&D or JD calibration.
   - **Score Distribution Histogram (AreaChart / BarChart):** Shows candidate score spread and highlights where keyword-stuffed resumes were down-ranked due to missing evidence.

2. Implement a Unified Theme System (Light / Dark / System) using `next-themes` and Tailwind `dark:` classes:
   - Add a crisp Dark Mode toggle in the top navigation bar.
   - Ensure high-contrast legibility across all drawers, badges, code/taxonomy pills, skeleton loaders, and Recharts axes/tooltips in both light and dark modes.
   - Add keyboard shortcuts (`j`/`k` to navigate candidates, `e` to toggle evidence drawer, `Cmd/Ctrl + K` to search skills/candidates).

```