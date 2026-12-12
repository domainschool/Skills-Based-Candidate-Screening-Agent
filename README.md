# Skills-Based Candidate Screening Agent

A taxonomy-grounded, deterministic candidate screening workspace built with Vite, React, strict TypeScript, and Tailwind CSS.

## Live Demo (GitHub Pages)
https://domainschool.github.io/Skills-Based-Candidate-Screening-Agent/

## Features (Tier 1 MVP)
- **3-Column Recruiter Workspace ("Sunlit Linen Journal" Design System):** Warm Alabaster canvas, Warm Linen sidebar, Editorial Soft Cards, and Botanical Pill Buttons.
- **Deterministic Fit-Scoring Engine (`calculateCandidateFit`):** Computes reproducible 0–100% fit scores and human-readable audit formulas from weighted O*NET/ESCO target skills (`Essential 2×`, `Preferred 1×`, `Ignored 0×`).
- **Explainable Candidate Audit Drawer:** Displays verbatim resume evidence quotes, match types (`Verified Evidence`, `Transferable / Adjacent`, `Keyword-Only`), missing skill gaps with suggested interview probe questions, and an inline-highlighted Raw Resume Inspector.
- **Local Resume Sandbox:** Paste any raw resume text to test rule-based evidence vs. keyword-only detection locally with zero API keys.
- **Interactive About & Learning Deck:** Built-in 8-section educational blueprint covering the business problem, HR domain knowledge, architecture, stakeholder personas, consulting valuations, resume strategy, and copyable AI vibe-coding prompts.

## Local Development
```bash
pnpm install
pnpm run dev
```

## Build & Deploy to GitHub Pages
```bash
pnpm run build
pnpm run deploy
```
