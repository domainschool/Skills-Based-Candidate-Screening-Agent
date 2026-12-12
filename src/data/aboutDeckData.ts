export interface PromptItem {
  id: string;
  tier: string;
  title: string;
  promptText: string;
}

export interface DomainConcept {
  term: string;
  tag: string;
  definition: string;
  whyItMatters: string;
}

export interface StakeholderPersona {
  role: string;
  goal: string;
  howTheyUseIt: string[];
}

export interface ConsultingLineItem {
  phase: string;
  scope: string;
  timeline: string;
  estimatedCost: string;
}

export const DOMAIN_CONCEPTS: DomainConcept[] = [
  {
    term: 'Taxonomic Normalization (O*NET & ESCO)',
    tag: 'Labor-Market Data',
    definition:
      'Mapping messy, idiosyncratic resume phrasing ("built ETL pipelines in Airflow", "orchestrated batch jobs") to canonical labor-market skill IDs and preferred labels from public frameworks like U.S. O*NET or European ESCO.',
    whyItMatters:
      'Prevents LLM synonym drift and lets every candidate and job description speak a single, comparable competency language.',
  },
  {
    term: 'Essential vs. Preferred & Transferable Skills',
    tag: 'Scoring Logic',
    definition:
      'Distinguishing must-have core competencies (weighted 2×) from nice-to-have skills (weighted 1×), while awarding partial credit (0.75×) when a candidate proves an adjacent/transferable skill from another industry.',
    whyItMatters:
      'Surfaces high-potential career switchers, veterans, and researchers whom literal keyword filters automatically reject.',
  },
  {
    term: 'Verified Evidence vs. Keyword Stuffing',
    tag: 'Signal Quality',
    definition:
      'Requiring concrete execution context—action verbs, scope, or quantified outcomes—to count a skill as Verified (1.0×), while down-weighting bare comma-separated skills lists as Keyword-Only (0.25×).',
    whyItMatters:
      'Neutralizes AI-generated keyword-stuffed resumes that waste hiring managers’ interview hours.',
  },
  {
    term: 'Deterministic Auditable Scoring',
    tag: 'Architecture',
    definition:
      'Using LLMs strictly for structured evidence extraction against a fixed taxonomy, while computing the numeric 0–100% Fit Score in pure, reproducible application code.',
    whyItMatters:
      'Eliminates shifting "vibe scores" and gives recruiters an exact mathematical formula they can defend to hiring managers and auditors.',
  },
  {
    term: 'EEOC Adverse-Impact & Algorithmic Transparency',
    tag: 'Compliance & Ethics',
    definition:
      'Regulatory scrutiny (such as EEOC guidelines, NYC Local Law 144, and the EU AI Act) requiring employers to audit automated hiring tools for bias and explain why candidates were ranked or filtered.',
    whyItMatters:
      'Black-box AI ranking creates legal liability; citing verbatim resume quotes and keeping humans in the loop makes screening defensible.',
  },
];

export const STAKEHOLDER_PERSONAS: StakeholderPersona[] = [
  {
    role: 'Talent Acquisition & Recruiters',
    goal: 'Triage high-volume requisitions quickly without overlooking non-traditional talent.',
    howTheyUseIt: [
      'Filter immediately for Non-Traditional Gems and Score ≥ 75% shortlists.',
      'Toggle skill weights (Essential / Preferred / Ignored) during intake calibration.',
      'Inspect verbatim resume quotes in seconds instead of reading dense 3-page resumes.',
    ],
  },
  {
    role: 'Hiring Managers',
    goal: 'Run focused, high-signal interviews centered on real skill gaps rather than pedigree.',
    howTheyUseIt: [
      'Review each candidate’s Essential Skill Coverage ratio before approving interviews.',
      'Use auto-generated Interview Probe Questions tailored to each missing skill gap.',
      'Distinguish trainable adjacent skills from missing foundational requirements.',
    ],
  },
  {
    role: 'HR Compliance & People Analytics',
    goal: 'Ensure fair, repeatable, and audit-ready screening across all requisitions.',
    howTheyUseIt: [
      'Audit the exact deterministic score formula and canonical O*NET/ESCO taxonomy IDs.',
      'Verify that keyword-stuffed resumes are down-ranked based on evidence, not proxies.',
      'Export structured CSV/JSON compliance bundles (Tier 3) for adverse-impact reviews.',
    ],
  },
  {
    role: 'Internal Mobility & L&D Teams',
    goal: 'Identify internal employees who are 70%+ ready for open roles and upskill the remaining gap.',
    howTheyUseIt: [
      'Spot "Partial Fit" candidates with strong core skills and 1–2 specific trainable gaps.',
      'Aggregate top missing skills across requisitions to prioritize company training budgets.',
    ],
  },
];

export const CONSULTING_VALUATION: ConsultingLineItem[] = [
  {
    phase: '1. Discovery, HR Domain & Taxonomy Design',
    scope: 'Stakeholder workshops, O*NET/ESCO schema mapping, scoring rubric & compliance review.',
    timeline: '2–3 weeks',
    estimatedCost: '$18,000 – $28,000',
  },
  {
    phase: '2. UI/UX Design & Editorial Design System',
    scope: 'Recruiter workspace wireframes, Explainable Audit Drawer UX, accessibility (WCAG AA/AAA).',
    timeline: '2–3 weeks',
    estimatedCost: '$15,000 – $25,000',
  },
  {
    phase: '3. Full-Stack & AI Extraction Engineering',
    scope: 'React/TypeScript frontend, O*NET v2 integration, structured LLM pipeline + Zod, deterministic engine.',
    timeline: '5–7 weeks',
    estimatedCost: '$42,000 – $72,000',
  },
  {
    phase: '4. Enterprise Auth, Persistence & Compliance QA',
    scope: 'PostgreSQL/RLS multi-tenancy, audit logs, CSV/JSON compliance export, security & deployment.',
    timeline: '3–4 weeks',
    estimatedCost: '$22,000 – $38,000',
  },
];

export const VIBE_CODING_PROMPTS: PromptItem[] = [
  {
    id: '1.1',
    tier: 'Tier 1 · MVP 1',
    title: 'Prompt 1.1: App Scaffold & Core Layout',
    promptText: `Build a clean, modern React + TypeScript + Tailwind CSS application (using Vite or Next.js App Router) called "Skills-Based Candidate Screening Agent".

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
     c) Toggle to inspect the raw resume text with highlighted evidence spans.`,
  },
  {
    id: '1.2',
    tier: 'Tier 1 · MVP 1',
    title: 'Prompt 1.2: Realistic Synthetic Dataset & Deterministic Scoring Engine',
    promptText: `Create a rich local dataset in \`src/data/mockScreeningData.ts\` and a pure deterministic scoring function in \`src/lib/scoringEngine.ts\`.

1. Create 2 realistic Job Requisitions:
   - Role A: "Senior Data & Operations Analyst" (mix of SQL, data pipeline orchestration, stakeholder communication, KPI modeling, cloud IAM/governance).
   - Role B: "AI Product Operations Manager" (workflow automation, LLM evaluation, cross-functional product discovery, regulatory risk, SQL/analytics).

2. Create 8 synthetic candidates per requisition covering 4 distinct archetypes so students can test edge cases:
   - "Non-Traditional High-Fit": Career switcher (e.g., logistics/supply-chain coordinator or academic researcher) who doesn't use exact JD buzzwords but demonstrates strong transferable skills with quantified outcomes.
   - "Keyword-Stuffed / Low Evidence": Repeats every JD keyword in a skills block, but experience bullets lack concrete execution or metrics.
   - "Partial Fit (Clear Skill Gaps)": Strong core technical skills (e.g., Python/SQL) but clearly missing 2 essential domain/governance skills.
   - "Traditional Strong Fit": Direct industry background with verified evidence.

3. Implement \`calculateCandidateFit(candidate, requisitionSkills)\` in \`src/lib/scoringEngine.ts\`:
   - Calculate score deterministically in TypeScript (not AI text):
     * Verified Essential Skill = 1.0 * weight
     * Transferable/Adjacent Essential Skill = 0.75 * weight
     * Unverified Keyword-Only Claim = 0.25 * weight
     * Missing Skill = 0
   - Return exact numeric breakdown, matched skills array, gap array, and human-readable audit formula string so the UI displays how the score was computed.`,
  },
  {
    id: '1.3',
    tier: 'Tier 1 · MVP 1',
    title: 'Prompt 1.3: Interactive "Compare & Simulate Resume" Playground',
    promptText: `Add a "Test Custom Resume (Local Sandbox)" modal/drawer to MVP 1 so users can paste any raw resume text and immediately test the local client-side rule matcher without an API key:
- Match pasted resume text against the active requisition's canonical skill labels and synonym arrays defined in \`mockScreeningData.ts\`.
- Detect whether a matched term appears inside an experience bullet with action/outcome verbs (counted as "Verified Evidence") vs. only in a comma-separated skills list (flagged as "Keyword-Only / Low Evidence").
- Append the newly scored candidate directly to the Center Feed state with a "Simulated" badge so the user can inspect their explainable breakdown and skill gaps right away.`,
  },
  {
    id: '2.1',
    tier: 'Tier 2 · Live APIs',
    title: 'Prompt 2.1: Secure Backend Setup, .env & O*NET / ESCO Taxonomy Service',
    promptText: `Upgrade the application to a full-stack architecture (Next.js App Router Route Handlers or Express/Fastify backend) with strict server-side secret handling.

1. Environment Variables:
   - Create \`.env.example\` and configure server-side reading for:
     * \`LLM_PROVIDER\` ("gemini" or "openai")
     * \`GEMINI_API_KEY\`
     * \`OPENAI_API_KEY\`
     * \`ONET_API_KEY\` (for O*NET Web Services v2 \`X-API-Key\` header)
   - Never expose API keys to client bundles.
   - Build a clean fallback mode: if \`ONET_API_KEY\` is missing, gracefully fall back to a bundled local ESCO JSON subset (\`src/data/esco_subset.json\`) and show a subtle status pill in the header.

2. Build \`/api/taxonomy/search\` (GET):
   - Query O*NET Web Services v2 endpoints using the \`X-API-Key\` header (include 200ms retry backoff on HTTP 429 rate limits) to search occupations, tasks, knowledge, skills, and abilities.
   - Normalize results into a unified \`TaxonomyConcept\` schema: \`{ id, source: 'ONET' | 'ESCO', code, preferredLabel, category, description }\`.
   - Add a "Taxonomy Explorer & JD Normalizer" drawer in the UI where recruiters can paste a raw Job Description, fetch live O*NET/ESCO skill concepts, and add them to the active requisition.`,
  },
  {
    id: '2.2',
    tier: 'Tier 2 · Live APIs',
    title: 'Prompt 2.2: Structured LLM Extraction Pipeline with Schema Validation',
    promptText: `Build a server-side endpoint \`POST /api/screen-candidate\` that implements a two-stage Retrieval-Augmented Classification & Extraction pipeline using Gemini or OpenAI structured outputs (JSON Schema):

1. Input: \`{ jobDescription, targetTaxonomySkills, resumeText, candidateName }\`.
2. Step 1 — Evidence & Claim Extraction (LLM):
   - Prompt the LLM to extract every skill claim from \`resumeText\` and map it ONLY to the provided \`targetTaxonomySkills\` IDs (preventing hallucinated skill names).
   - For each mapped skill, require the LLM to output: \`taxonomyId\`, \`matchType\` ("verified_evidence" | "transferable_adjacent" | "keyword_only"), \`confidence\`, \`evidenceQuote\`, and \`reasoning\`.
   - Also generate 1 targeted interview question for each missing essential skill.
3. Step 2 — Deterministic Scoring (Server-Side TypeScript):
   - Pass the validated LLM extraction JSON into our deterministic \`calculateCandidateFit()\` engine so the numeric Fit Score is 100% reproducible and auditable.
4. Error Handling:
   - Validate LLM output with Zod. If malformed, retry once with a repair prompt or return a structured error response.`,
  },
  {
    id: '2.3',
    tier: 'Tier 2 · Live APIs',
    title: 'Prompt 2.3: Async Queue Processing, Loading Skeletons & Batch Upload UX',
    promptText: `Upgrade the frontend screening workflow to handle asynchronous server-side LLM and taxonomy calls gracefully:

1. Replace the local-only sandbox modal with a "Screen New Candidate(s)" drawer supporting single resume paste OR multi-resume batch upload (\`.txt\` / \`.md\` / \`.json\` files, up to 10 resumes at once).
2. Add realistic skeleton loading states (\`CandidateCardSkeleton\` and \`AuditDrawerSkeleton\`) while \`/api/screen-candidate\` requests are in flight.
3. Implement concurrent queue processing (concurrency limit of 2–3 requests at a time) with per-candidate progress indicators ("Extracting skills...", "Mapping to O*NET/ESCO...", "Scoring complete") so the UI updates progressively as each candidate finishes.`,
  },
  {
    id: '3.1',
    tier: 'Tier 3 · Enterprise',
    title: 'Prompt 3.1: Supabase / PostgreSQL Schema & Persistent Repository Layer',
    promptText: `Add persistent database storage using Supabase (PostgreSQL) with clean server-side data access and full audit logging:

1. Generate SQL migration scripts (\`supabase/migrations/001_init_screening_schema.sql\`) with Row-Level Security (RLS) policies for: \`organizations\`, \`profiles\` (roles: \`admin\`, \`recruiter\`, \`hiring_manager\`), \`requisitions\`, \`requisition_skills\`, \`candidates\`, \`candidate_skill_audits\`, and immutable \`audit_logs\`.
2. Replace volatile in-memory state with Server Actions / API routes backed by Supabase.
3. Add a "Human-in-the-Loop Override" feature in the Candidate Audit Drawer allowing recruiters to approve/dispute an AI skill match with a required reason note, saving to \`candidate_skill_audits\` and \`audit_logs\`.`,
  },
  {
    id: '3.2',
    tier: 'Tier 3 · Enterprise',
    title: 'Prompt 3.2: Middleware Route Guards, RBAC & Compliance Export',
    promptText: `Implement enterprise authentication and route protection:

1. Configure server auth guards using Supabase Auth SSR to protect \`/dashboard\`, \`/requisitions/*\`, \`/analytics\`, and \`/api/*\` routes.
2. Enforce Role-Based Access Control (RBAC): \`recruiter\` & \`admin\` can create requisitions, run AI screening, edit skill weights, and log overrides; \`hiring_manager\` has read-only access to ranked shortlists, evidence quotes, and interview probe guides.
3. Add a "Compliance & Audit Export" feature allowing export of a requisition's complete screening report as a structured CSV or JSON audit bundle containing taxonomy IDs, deterministic score formulas, evidence quotes, and recruiter overrides.`,
  },
  {
    id: '3.3',
    tier: 'Tier 3 · Enterprise',
    title: 'Prompt 3.3: Executive Analytics Dashboard (Recharts) & Keyboard Shortcuts',
    promptText: `Add an Enterprise Talent Intelligence view and polish the entire UI for executive demos:

1. Create \`/dashboard/analytics\` using Recharts (\`ResponsiveContainer\`) with 3 interactive visualizations:
   - Talent Pool Archetype Breakdown (BarChart)
   - Top Requisition Skill Gaps (Horizontal BarChart)
   - Score Distribution Histogram (AreaChart / BarChart)
2. Add keyboard shortcuts (\`j\`/\`k\` to navigate candidates, \`e\` to toggle evidence drawer, \`Cmd/Ctrl + K\` to search skills/candidates).`,
  },
];

