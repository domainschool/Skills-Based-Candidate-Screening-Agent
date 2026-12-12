```markdown
# AI Agent Instructions: Skills-Based Candidate Screening Agent

## Step 1: Define the Project First

Before writing any application code, you must:

1. Create a file called `project_specs.md` tailored specifically to the **Skills-Based Candidate Screening Agent** (mapping resumes and job descriptions to standardized skills taxonomies, scoring candidate fit deterministically with explainable reasoning, and highlighting skill gaps across Tier 1 local mock mode, Tier 2 live O*NET / ESCO + LLM extraction, and Tier 3 enterprise persistence/analytics).
2. Clearly define in `project_specs.md`:
   - **What the user can send as input:** Job requisitions / job descriptions, skill weightings (essential vs. preferred vs. ignored), synthetic or pasted candidate resumes (single or batch `.txt` / `.md` / `.json`), search/archetype filters, and recruiter audit/override notes.
   - **What workflows exist:**
     - Tier 1 (MVP 1): Zero-config local mock screening, deterministic score calculation, skill-weight toggling, local resume sandbox testing, and explainable skill-gap drilldown.
     - Tier 2 (MVP 2): Server-side taxonomy lookup/normalization (O*NET Web Services v2 API with local ESCO fallback), structured LLM evidence extraction (`verified_evidence`, `transferable_adjacent`, `keyword_only`, verbatim quotes, gap interview questions), async queue processing, and loading skeletons.
     - Tier 3 (Enterprise Scaling): Persistent relational storage & RLS, role-based access control (`admin`, `recruiter`, `hiring_manager`), human-in-the-loop override logging, compliance/audit export, Recharts talent/gap/score analytics, and unified Light/Dark/System theme toggles.
   - **What tools and stack are being used:** Vite, React, TypeScript, Tailwind CSS, Lucide-React, `pnpm`, O*NET Web Services API / ESCO taxonomy dataset, server-side LLM APIs (Gemini / OpenAI via `.env`), Supabase / PostgreSQL, Recharts, and GitHub Pages (`gh-pages`).
   - **What outputs are expected:** Ranked candidate list with fit scores (0–100%), essential skill coverage ratios, matched taxonomy-grounded skills with verbatim resume quotes, highlighted skill gaps, suggested interview probe questions, compliance audit exports, and analytics charts.
   - **Where data is stored:** Local mock datasets (`src/data/mockScreeningData.ts`, `src/data/esco_subset.json`) and client state in Tier 1; server-side environment variables (`.env` / `.env.example`) and request/response pipelines in Tier 2; Supabase / PostgreSQL tables (`organizations`, `profiles`, `requisitions`, `requisition_skills`, `candidates`, `candidate_skill_audits`, `audit_logs`) in Tier 3.
   - **Where the system will be deployed:** Local development environment first, with Vite static/frontend builds configured for **GitHub Pages** (and server/database layers configured as specified per tier).
   - **What "done" looks like:** All requested tier features build cleanly under strict `tsc` with zero errors, pass local testing, update living documentation (`explainer.md` and `Prompts.md`), and receive explicit user confirmation before any GitHub push or deployment.
3. Show the full `project_specs.md` file to the user.
4. Wait for explicit user approval.

**Critical Gate:** No application code may be written before `project_specs.md` is shown and explicitly approved.

---

## Universal Coding Standards

- **Strict TypeScript:** All code must be written in TypeScript. Never use the `any` type. Define explicit interfaces/types for all API responses, taxonomy concepts, scoring results, component props, and state.
- **Modularity:** Keep components small and modular. Extract business logic, deterministic scoring (`calculateCandidateFit`), taxonomy/LLM integration, and data fetching into custom hooks and dedicated service/utility modules, keeping UI components focused on presentation.
- **Environment Security:** Never hardcode API keys, tokens, or secrets in source code. Always use `.env` (gitignored) for local secrets and maintain a `.env.example` file. Never expose server secrets via client-side variables.
- **Incremental Development:** Do not attempt to build the entire application in a single step. Build the foundational structure first, verify it locally, and progress incrementally through Tier 1, Tier 2, and Tier 3.
- **Graceful Error Handling:** Always implement loading states (including skeleton loaders) and error boundaries. If an external API (such as O*NET or an LLM provider) fails or is unconfigured, provide a clean fallback UI or deterministic local fallback rather than crashing the application.
- **Package Manager:** ALWAYS use `pnpm` (never `npm` or `yarn`) for all package installations, project scaffolding (`pnpm create vite`), builds (`pnpm run build`), and script executions (`pnpm run dev`) to conserve disk space.

---

## Deployment Standards (GitHub Pages)

Follow these standards for Vite-based applications targeting GitHub Pages:

### 1. Environment Configuration
- **Base Path:** In `vite.config.ts`, set `base` to match the exact GitHub repository name (with leading and trailing slashes) so CSS, JS, and asset paths resolve properly from the repository subpath:

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/YOUR-REPOSITORY-NAME/',
})

```

### 2. Deployment Tooling

* **Package:** Install `gh-pages` as a development dependency using `pnpm`:

```bash
pnpm add -D gh-pages

```

* **Scripts:** Add the deployment scripts to `package.json`:

```json
{
  "scripts": {
    "predeploy": "pnpm run build",
    "deploy": "gh-pages -d dist"
  }
}

```

### 3. Launch Workflow

Follow this 3-step sequence for every deployment, **only after receiving explicit confirmation from the user first**:

1. **Source Sync:** Stage, commit, and push all source code and documentation changes to the `main` branch.
2. **Execution:** Run `pnpm run deploy` to build the `dist` bundle and publish it to the `gh-pages` branch.
3. **Activation:** In GitHub repository **Settings > Pages**, confirm the source is set to deploy from the `gh-pages` branch.

### 4. Troubleshooting Checklist

* **Clean Build:** If `pnpm run build` or `tsc` fails, resolve unused imports/variables, missing types, or strict TypeScript violations before deploying.
* **Asset Errors:** If the published page renders blank or returns 404s on assets, verify `base` in `vite.config.ts` matches `/<exact-repo-name>/` and that `gh-pages` published the latest `dist` output.

---

## Living Documentation (`explainer.md` & `Prompts.md`)

* **Living Documentation (`explainer.md`):** Maintain an `explainer.md` file in the repository documenting the architecture, domain logic (taxonomy mapping, evidence vs. keyword-only claims, skill gaps, deterministic scoring), data flow, and key design decisions as the project evolves.
* **Confirmation Before GitHub / Production:** Before moving **any** code change to GitHub (`git push` or `pnpm run deploy`) or production, **always ask for explicit confirmation first** so changes can be tested locally first. Never push code changes or deploy to production without explicit confirmation every single time.
* **Prompt Log (`Prompts.md`):** Continuously update `Prompts.md` whenever major changes, new tiers/features, architecture shifts, or significant refinements are introduced during development.

```

```