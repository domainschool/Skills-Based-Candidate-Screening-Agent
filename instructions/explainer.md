**Name of the Product:** Skills-Based Candidate Screening Agent

### 1. The Business Problem

Talent acquisition teams are drowning in high-volume, AI-polished applications where candidates mirror exact keywords from job descriptions without demonstrating real capability. Legacy Applicant Tracking System (ATS) keyword filters either over-reject non-traditional candidates (career switchers, bootcamps, military veterans, internal transfers) who describe equivalent competencies in different terms, or surface "keyword-stuffed" resumes that waste hiring managers' interview hours. Worse, opaque LLM ranking scores create high compliance and audit exposure under equal employment opportunity rules (such as EEOC adverse-impact scrutiny and evolving algorithmic hiring transparency rules) because recruiters cannot defend *why* a candidate was ranked low or filtered out.

### 2. The Industry Logic

Building this product teaches students how labor-market talent matching actually works beneath resume text:

* **Taxonomic Normalization vs. String Matching:** Resumes and job descriptions use noisy, idiosyncratic phrasing (*"built ETL pipelines in Airflow"*, *"automated data ingestion"*, *"orchestrated batch jobs"*). Mapping claims to a canonical skills taxonomy (such as O*NET knowledge/skills/abilities or ESCO skills/competences) turns unstructured prose into structured, comparable competency vectors.
* **Transferability & Skill Gaps:** Hiring is rarely binary. Domain logic distinguishes *core/essential* skills from *optional/adjacent* skills, estimates proficiency or recency from work evidence, and highlights specific **skill gaps** (e.g., strong SQL + data modeling + Python, missing cloud IAM governance) so recruiters can coach or upskill rather than auto-reject.
* **Auditability & Explainable Scoring:** In talent screening, "black-box" scores are a liability. Every fit score should trace back to explicit skill evidence spans, taxonomy IDs/URIs, and clear gap rationales—supporting human-in-the-loop review and adverse-impact auditing.
* **Architectural Pattern:** **Retrieval-Augmented Classification & Structured Extraction Pipeline** (combining deterministic taxonomy lookup/vector retrieval over O*NET or ESCO with schema-constrained LLM extraction and deterministic scoring rules, optionally paired with batch/webhook processing for high-volume requisition queues).

### 3. The Data Source

* **Prototype / Vibe-Code Data:**
* **O*NET Web Services API** (RESTful JSON API backed by the O*NET database, authenticated via developer API key / `X-API-Key` header, covering occupations, tasks, knowledge, skills, and abilities) **or** the **ESCO Dataset** (freely downloadable European Skills, Competences, Qualifications and Occupations tables—such as `skills_en`, `occupations_en`, and hierarchy/relation files—grouping skills into knowledge, skills, transversal skills, and languages with essential/optional occupation links).
* **Synthetic Resumes & Job Descriptions:** Generate a structured JSON/Markdown dataset of 30–100 synthetic candidates (mix of traditional paths, non-traditional transitions, and keyword-stuffed/low-signal resumes) paired against 5–10 realistic job requisitions.


* **Where Real Production Data Comes From:**
* **Internal Enterprise Systems:** ATS platforms (e.g., Greenhouse, Workday, Lever) for live requisitions, applicant resumes, recruiter disposition notes, and interview outcomes; Human Capital Information Systems (HRIS) for internal mobility and skill profiles.
* **Paid / Proprietary Market Intelligence APIs:** Commercial talent graphs, labor-market skill APIs, and enrichment providers that supply real-time emerging tech skills, salary/demand benchmarks, and verified credential/work-history signals beyond static government taxonomies.



---

# Why Keyword Filters Break Hiring—and How to Vibe-Code a Skills-Based Screening Agent

Every hiring cycle has a predictable moment of friction: a recruiter opens a requisition, sees hundreds of applications, and realizes half the resumes read like they were written by the same AI prompt—while a sharp candidate from an adjacent background got buried because they wrote *"logistics network optimization"* instead of *"supply chain analytics."*

If you are teaching students or prototyping a Micro-SaaS using **vibe coding** (building rapidly with AI coding assistants, iterating on prompts, schemas, and UI flows), the **Skills-Based Candidate Screening Agent** is an ideal project. It looks simple on the surface—*compare a resume to a job description*—but underneath it forces students to wrestle with real industry structure, data modeling, and explainability.

This primer sets up the domain mental model before writing prototype code.

---

## 1. What Is Actually Broken in Resume Screening?

Traditional screening splits into two flawed extremes:

1. **Brittle Keyword & Boolean Matching:** Keyword search treats language literally. If a job description asks for *"Kubernetes"* and a candidate writes *"container orchestration on EKS and GKE,"* a naive filter misses the match. Conversely, candidates increasingly paste job-description phrases into their resumes or generate tailored versions with AI, inflating surface keyword overlap without deeper proof of execution.
2. **Opaque "Vibe" LLM Scores:** Asking an LLM *"Rate this candidate from 1 to 100 for this role"* produces confident-sounding numbers with shifting criteria. Two runs—or two slightly reworded prompts—can yield different scores, and recruiters cannot easily explain to a hiring manager or compliance reviewer why Candidate A beat Candidate B.

A **skills-based screening engine** changes the unit of comparison from *raw words* to *normalized competencies and evidence*:

* **Job Description → Target Skill Profile:** Extract required vs. preferred competencies and map them to standard taxonomy concepts.
* **Resume → Verified Skill Claims + Evidence:** Extract demonstrated skills alongside context (role, duration/recency, concrete deliverables/outcomes).
* **Comparison → Fit Score + Skill Gap Report:** Compute transparent coverage across essential skills, highlight missing or weak skills, and cite exact resume snippets as proof.

---

## 2. Understanding the Taxonomies: O*NET and ESCO

Students building this prototype do not have to invent a skills dictionary from scratch. Public labor-market taxonomies already encode how occupations and skills relate:

### O*NET (Occupational Information Network)

* **What it represents:** A comprehensive U.S. occupational database and RESTful web service (`O*NET Web Services`) organized around standardized occupation codes, tasks, knowledge areas, skills, and abilities.
* **Why it helps in a prototype:** It gives students a clear hierarchy linking **occupations** to the **skills, knowledge, and tasks** expected in those roles. When a job post uses a trendy title (e.g., *"Growth Product Analyst"*), students can anchor it to closer canonical occupational profiles and skill descriptors.

### ESCO (European Skills, Competences, Qualifications and Occupations)

* **What it represents:** A structured classification organized around three interconnected pillars—**Occupations**, **Skills/Competences**, and **Qualifications**—available as downloadable datasets (CSV/ODS) and relation tables.
* **Why it helps in a prototype:** ESCO explicitly categorizes skills and competences (such as knowledge, skills, transversal skills, and languages) and models **relationships**—including broader/narrower skill hierarchies and which skills are *essential* versus *optional* for a given occupation. That distinction (*essential* vs. *optional* and *broader* vs. *narrower*) maps directly to scoring weights and transferable-skill reasoning.

### A Crucial Lesson for Students: Taxonomy Grounding

LLMs are great at reading messy resumes, but if you let an LLM invent free-text skill names on every run, you get synonyms and drift (*"MLOps"*, *"Machine Learning Ops"*, *"ML Production"*). By grounding extracted skills against a fixed taxonomy ID/label set (via search/embedding lookup + constrained selection), every candidate and job speaks the same language.

---

## 3. Designing the Architecture for Vibe Coding

When vibe coding an AI workflow, the biggest trap is dumping the entire job description, taxonomy, and resume into one giant prompt and hoping for clean JSON. Instead, teach students to build a **modular, inspectable pipeline**:

1. **Ingestion & Normalization Layer:** Parse synthetic resumes and job descriptions into clean sections (summary, experience blocks, projects, education/certifications, requirements). Strip or isolate irrelevant fluff so extraction stays focused.
2. **Taxonomy Grounding Layer (RAG / Lookup):** For candidate skill claims and job requirements, retrieve top matching taxonomy concepts (from O*NET API responses or local ESCO tables) so the model selects from real, canonical skills rather than hallucinating labels.
3. **Structured Extraction Layer:** Use schema-validated outputs (e.g., JSON schemas) to capture:
* Canonical skill ID and preferred label
* Confidence / evidence strength
* Supporting quote or accomplishment from the resume


4. **Deterministic Scoring & Gap Engine:** Calculate the fit score in *application code* (not inside the LLM's head!) using explicit rules—for example, weighting essential skills higher than optional ones, recognizing adjacent/related skills at partial credit, and listing unmatched essential skills as **skill gaps**.
5. **Explainable Summary Layer:** Generate a concise recruiter brief summarizing strengths, skill gaps, and open interview questions—always tied back to the deterministic score breakdown and cited evidence.

Keeping math and score weights in deterministic code makes the app **reproducible, debuggable, and easy to tune** during vibe-coding iterations.

---

## 4. Generating Synthetic Data That Actually Tests the System

If all synthetic resumes are generated with *"Generic Strong Candidate"* prompts, the prototype will look artificially good and hide edge cases. Have students create intentional archetypes:

* **The Non-Traditional High-Fit Candidate:** No classic title match (e.g., former operations specialist or STEM researcher transitioning into analytics/product), but strong underlying skills and concrete impact. Tests whether taxonomy mapping catches transferable skills where keyword filters fail.
* **The Keyword-Stuffed Candidate:** Repeats buzzwords in a skills list without backing them up in experience bullets. Tests whether the extractor requires *evidence* rather than mere keyword presence.
* **The Partial-Fit Candidate:** Matches ~65–75% of essential skills with clear, specific gaps (e.g., has core programming and data skills, lacks cloud deployment or domain compliance experience). Tests **skill gap** clarity and actionable recruiter/upskilling notes.
* **The Misaligned Candidate:** Polished resume, well-written, wrong domain. Tests precision so false positives do not clutter the shortlist.

---

## 5. Ethics, Bias, and Explainability in Hiring AI

Screening tools sit right next to high-stakes human decisions. Research and audits on AI hiring and resume ranking have repeatedly highlighted risks when models rely on surface proxies—such as prestige cues, demographic signals, or uncalibrated heuristics—or operate as black boxes.

In your classroom or prototype build, emphasize three practical guardrails:

* **Evidence Over Proxies:** Score demonstrated skills and outcomes rather than pedigree or buzzword density.
* **Show Your Work:** Display exact skill matches, missing skills, and source quotes so a human reviewer can spot a misread immediately.
* **Decision Support, Not Auto-Rejection:** Frame the tool to help recruiters triage, spot overlooked talent, and focus interviews on real skill gaps—keeping humans accountable for hiring choices.

---

## 6. Why Domain Knowledge Matters So Much for Tech Professionals

Vibe coding makes it faster than ever to spin up a working UI, wire an API, and call an LLM. Because **implementation speed is cheapening**, *knowing what to build, what edge cases exist, and what "correct" means in the real world* becomes the real differentiator.

Here is why deep domain knowledge is essential for engineers, builders, and product thinkers:

* **Prompts Fail Where Domain Rules Live:** AI can write code in seconds, but it cannot invent your domain's edge cases unless you know them. In recruiting, knowing the difference between a *must-have skill*, a *trainable adjacent skill*, and a *keyword trap* shapes the entire product logic.
* **Better Data Modeling & Evaluation:** Domain fluency tells you what your data schema needs (like separating skill claims from evidence quotes, or essential vs. optional requirements) and how to build test cases that reflect real industry messiness rather than toy examples.
* **Trust, Risk, and Real-World Adoption:** Enterprises rarely adopt AI tools just because a demo looks slick. They adopt tools that respect workflow realities, regulatory/compliance boundaries, and human accountability. When you understand the industry, you design systems people actually trust and use.
* **From "Prompt Tinkerer" to Problem Solver:** Anyone can paste a prompt until something compiles. Tech professionals who pair AI-assisted building with genuine domain mastery can diagnose *why* a model is wrong in domain terms, ask sharper questions of stakeholders, and build software that solves costly problems rather than creating new ones.

For students starting this build: treat vibe coding as your **construction speed**, and treat **domain knowledge** as your **compass**. Master the hiring problem and skill taxonomy first, and every prompt, schema, and score you build will have a clear purpose.