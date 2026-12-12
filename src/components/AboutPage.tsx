import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Compass,
  Copy,
  Database,
  DollarSign,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {
  CONSULTING_VALUATION,
  DOMAIN_CONCEPTS,
  STAKEHOLDER_PERSONAS,
  VIBE_CODING_PROMPTS,
} from '../data/aboutDeckData';

interface AboutPageProps {
  onClose: () => void;
}

type DeckSectionId =
  | 'problem'
  | 'domain'
  | 'architecture'
  | 'stakeholders'
  | 'valuation'
  | 'resume'
  | 'prompts'
  | 'enhancements';

const NAV_SECTIONS: {
  id: DeckSectionId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'problem', label: '1. Problem & Core Concept', icon: Compass },
  { id: 'domain', label: '2. Required Domain Knowledge', icon: Award },
  { id: 'architecture', label: '3. Data Flow & Architecture', icon: Database },
  { id: 'stakeholders', label: '4. Stakeholders & Personas', icon: Users },
  { id: 'valuation', label: '5. Commercial Valuations', icon: DollarSign },
  { id: 'resume', label: '6. College & Resume Strategy', icon: Briefcase },
  { id: 'prompts', label: '7. AI Vibe-Coding Prompts', icon: Code2 },
  { id: 'enhancements', label: '8. Further Enhancements', icon: Sparkles },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onClose }) => {
  const [activeSection, setActiveSection] = useState<DeckSectionId>('problem');
  const [openPromptId, setOpenPromptId] = useState<string>('1.1');
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  const handleCopyPrompt = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPromptId(id);
      window.setTimeout(() => {
        setCopiedPromptId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  return (
    <div className="min-h-screen bg-alabaster text-charcoal flex flex-col">
      {/* Top Learning Deck Header */}
      <header className="sticky top-0 z-20 bg-alabaster/95 backdrop-blur-md border-b border-hairline">
        <div className="max-w-[1440px] mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-sage-bg border border-sage/20 flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-sage-ink" />
            </div>
            <div>
              <p className="font-mono text-caption uppercase tracking-wider text-taupe">
                Educational Blueprint
              </p>
              <h1 className="font-serif text-h3 text-charcoal leading-tight">
                Skills-Based Screening · Learning Deck &amp; Systems Architecture
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="botanical-btn-ghost border border-hairline bg-white shadow-nav-pill"
          >
            <span>Back to Workspace</span>
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main 2-Column Learning Deck Body */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-[290px_1fr] gap-8 items-start">
        {/* Left Navigation Rail */}
        <nav
          aria-label="Learning Deck Sections"
          className="bg-linen rounded-3xl border border-hairline p-3 flex flex-col gap-1.5 lg:sticky lg:top-[89px]"
        >
          {NAV_SECTIONS.map((sec) => {
            const Icon = sec.icon;
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActiveSection(sec.id)}
                className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-2xl text-body font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-sage text-alabaster shadow-pill-sage'
                    : 'bg-white/75 text-umber border border-hairline/70 hover:bg-white hover:text-charcoal'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-alabaster' : 'text-sage'
                  }`}
                />
                <span className="truncate">{sec.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Content Card */}
        <main className="editorial-card p-6 sm:p-8 lg:p-10 min-h-[620px]">
          {activeSection === 'problem' && (
            <div className="flex flex-col gap-6">
              <div>
                <span className="font-mono text-caption uppercase text-sage-ink">
                  Section 01 · Business Context
                </span>
                <h2 className="font-serif text-h1 text-charcoal mt-1 flex items-center gap-3">
                  <Compass className="w-7 h-7 text-sage shrink-0" />
                  The Business Problem: Why Keyword Filters Break Hiring
                </h2>
              </div>

              <p className="text-body text-umber leading-relaxed">
                Talent acquisition teams are drowning in high-volume, AI-polished applications where
                candidates mirror exact keywords from job descriptions without demonstrating real
                capability. Legacy Applicant Tracking System (ATS) keyword filters either{' '}
                <strong className="text-charcoal font-medium">
                  over-reject non-traditional candidates
                </strong>{' '}
                (career switchers, military veterans, researchers, internal transfers) or surface
                keyword-stuffed resumes that waste hiring managers&apos; interview hours.
              </p>

              {/* Visual Problem Flow */}
              <div className="bg-alabaster border border-hairline rounded-3xl p-6">
                <p className="font-mono text-caption uppercase text-taupe mb-4">
                  The Broken Screening Flow
                </p>
                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-3">
                  <div className="bg-clay-bg border border-clay-ink/20 rounded-2xl p-4 text-center">
                    <p className="font-sans text-body font-semibold text-clay-ink">
                      AI-Polished &amp; Keyword-Stuffed Resumes
                    </p>
                    <p className="text-caption text-clay-ink/80 mt-1">
                      High buzzword overlap, low execution proof
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-taupe mx-auto rotate-90 md:rotate-0" />
                  <div className="bg-terracotta-bg border border-terracotta/25 rounded-2xl p-4 text-center">
                    <p className="font-sans text-body font-semibold text-terracotta-ink">
                      Brittle ATS Filters &amp; Opaque LLM Scores
                    </p>
                    <p className="text-caption text-terracotta-ink/80 mt-1">
                      Misses synonyms; unexplainable 1–100 ratings
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-taupe mx-auto rotate-90 md:rotate-0" />
                  <div className="bg-clay-bg border border-clay-ink/20 rounded-2xl p-4 text-center">
                    <p className="font-sans text-body font-semibold text-clay-ink">
                      Missed Talent &amp; EEOC Audit Exposure
                    </p>
                    <p className="text-caption text-clay-ink/80 mt-1">
                      Wasted interviews &amp; undefendable rejections
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-sage-bg/60 border border-sage/20 rounded-3xl p-6">
                <h3 className="font-serif text-h3 text-sage-ink mb-2">
                  The Solution: Evidence-First, Taxonomy-Grounded Screening
                </h3>
                <p className="text-body text-charcoal leading-relaxed">
                  This application shifts the unit of comparison from <em>raw strings</em> to{' '}
                  <strong>normalized competencies and verbatim evidence</strong>. Every job
                  requirement is anchored to a canonical O*NET or ESCO skill code, every candidate
                  claim is graded by execution proof (Verified vs. Transferable vs. Keyword-Only),
                  and the final Fit Score is computed by a transparent, deterministic formula that
                  recruiters can inspect and defend.
                </p>
              </div>
            </div>
          )}

          {activeSection === 'domain' && (
            <div className="flex flex-col gap-6">
              <div>
                <span className="font-mono text-caption uppercase text-sage-ink">
                  Section 02 · Domain Mastery
                </span>
                <h2 className="font-serif text-h1 text-charcoal mt-1">
                  Required HR &amp; Labor-Market Domain Knowledge
                </h2>
                <p className="text-body text-umber mt-2">
                  AI can generate React components in seconds, but it cannot invent hiring edge
                  cases unless you understand the underlying industry rules. Master these 5 concepts:
                </p>
              </div>

              <div className="flex flex-col gap-4">
                {DOMAIN_CONCEPTS.map((concept) => (
                  <div
                    key={concept.term}
                    className="bg-alabaster border border-hairline rounded-3xl p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h3 className="font-serif text-h3 text-charcoal">{concept.term}</h3>
                      <span className="font-mono text-caption px-3 py-1 rounded-full bg-slateinfo-bg text-slateinfo-ink">
                        {concept.tag}
                      </span>
                    </div>
                    <p className="text-body text-charcoal leading-relaxed">
                      {concept.definition}
                    </p>
                    <p className="text-caption text-sage-ink bg-sage-bg/70 rounded-2xl px-3.5 py-2 mt-3">
                      <strong>Why it matters:</strong> {concept.whyItMatters}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'architecture' && (
            <div className="flex flex-col gap-6">
              <div>
                <span className="font-mono text-caption uppercase text-sage-ink">
                  Section 03 · Systems Design
                </span>
                <h2 className="font-serif text-h1 text-charcoal mt-1">
                  High-Level Data Flow &amp; Architecture
                </h2>
                <p className="text-body text-umber mt-2">
                  Instead of dumping a resume and job description into one giant prompt, this app
                  uses a modular <strong>Retrieval-Augmented Classification &amp; Structured Extraction</strong>{' '}
                  pipeline:
                </p>
              </div>

              {/* 5-Stage Pipeline */}
              <div className="flex flex-col gap-3">
                {[
                  {
                    step: '01',
                    title: 'Ingestion & Normalization Layer',
                    desc: 'Parses job descriptions and resumes into structured sections (experience bullets vs. skills lists) so extraction focuses on execution evidence.',
                  },
                  {
                    step: '02',
                    title: 'Taxonomy Grounding Layer (O*NET v2 / ESCO)',
                    desc: 'Retrieves canonical skill IDs, preferred labels, and synonym maps so the extractor selects from real labor-market concepts rather than hallucinating labels.',
                  },
                  {
                    step: '03',
                    title: 'Schema-Constrained Extraction Layer',
                    desc: 'Extracts matched skill IDs, match type (verified_evidence, transferable_adjacent, keyword_only), confidence, and verbatim resume quotes (validated via Zod in Tier 2).',
                  },
                  {
                    step: '04',
                    title: 'Deterministic Scoring & Gap Engine (TypeScript)',
                    desc: 'Computes the 0–100% Fit Score, Essential Coverage ratio, and audit formula in pure TypeScript code—100% reproducible across runs.',
                  },
                  {
                    step: '05',
                    title: 'Explainable Recruiter Brief & Audit View',
                    desc: 'Renders ranked cards, inline-highlighted raw resumes, missing skill gaps, and tailored interview probe questions for human-in-the-loop decisions.',
                  },
                ].map((stage) => (
                  <div
                    key={stage.step}
                    className="flex items-start gap-4 bg-alabaster border border-hairline rounded-2xl p-4"
                  >
                    <span className="font-mono text-caption font-semibold bg-sage text-alabaster rounded-full w-8 h-8 flex items-center justify-center shrink-0 mt-0.5">
                      {stage.step}
                    </span>
                    <div>
                      <h3 className="font-serif text-h3 text-charcoal">{stage.title}</h3>
                      <p className="text-body text-umber mt-0.5">{stage.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Tier Progression */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="bg-white border border-hairline rounded-2xl p-4 shadow-nav-pill">
                  <span className="font-mono text-caption text-sage-ink">TIER 1 · CURRENT</span>
                  <h4 className="font-serif text-h3 text-charcoal mt-1">Zero-Config Local MVP</h4>
                  <p className="text-caption text-umber mt-1">
                    Vite + React + strict TypeScript, local synthetic archetypes, deterministic
                    scoring, and Local Resume Sandbox.
                  </p>
                </div>
                <div className="bg-white border border-hairline rounded-2xl p-4 shadow-nav-pill">
                  <span className="font-mono text-caption text-terracotta-ink">TIER 2 · LIVE AI</span>
                  <h4 className="font-serif text-h3 text-charcoal mt-1">O*NET + LLM Pipeline</h4>
                  <p className="text-caption text-umber mt-1">
                    Server-side O*NET v2 API (with ESCO fallback), Gemini/OpenAI structured JSON
                    extraction, Zod validation, and batch queues.
                  </p>
                </div>
                <div className="bg-white border border-hairline rounded-2xl p-4 shadow-nav-pill">
                  <span className="font-mono text-caption text-slateinfo-ink">TIER 3 · ENTERPRISE</span>
                  <h4 className="font-serif text-h3 text-charcoal mt-1">Persistence &amp; Governance</h4>
                  <p className="text-caption text-umber mt-1">
                    Supabase PostgreSQL + RLS, RBAC, human-in-the-loop override logs, CSV/JSON
                    compliance export, and Recharts analytics.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'stakeholders' && (
            <div className="flex flex-col gap-6">
              <div>
                <span className="font-mono text-caption uppercase text-sage-ink">
                  Section 04 · Users &amp; Workflows
                </span>
                <h2 className="font-serif text-h1 text-charcoal mt-1">
                  Stakeholders &amp; How They Use This App
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {STAKEHOLDER_PERSONAS.map((persona) => (
                  <div
                    key={persona.role}
                    className="bg-alabaster border border-hairline rounded-3xl p-5 flex flex-col gap-3"
                  >
                    <h3 className="font-serif text-h3 text-charcoal">{persona.role}</h3>
                    <p className="text-body text-umber">{persona.goal}</p>
                    <ul className="flex flex-col gap-2 pt-2 border-t border-hairline">
                      {persona.howTheyUseIt.map((item) => (
                        <li key={item} className="text-caption text-charcoal flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-sage mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'valuation' && (
            <div className="flex flex-col gap-6">
              <div>
                <span className="font-mono text-caption uppercase text-sage-ink">
                  Section 05 · Commercial Reality
                </span>
                <h2 className="font-serif text-h1 text-charcoal mt-1">
                  External Consulting Build Estimate
                </h2>
                <p className="text-body text-umber mt-2">
                  If an enterprise hired a boutique product &amp; AI consulting firm to design,
                  build, and deploy a production-grade version of this system (Tiers 1–3), here is
                  the realistic market breakdown:
                </p>
              </div>

              <div className="overflow-x-auto border border-hairline rounded-3xl">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-linen border-b border-hairline">
                      <th className="py-3.5 px-4 font-mono text-caption uppercase text-umber">
                        Phase
                      </th>
                      <th className="py-3.5 px-4 font-mono text-caption uppercase text-umber">
                        Scope
                      </th>
                      <th className="py-3.5 px-4 font-mono text-caption uppercase text-umber">
                        Timeline
                      </th>
                      <th className="py-3.5 px-4 font-mono text-caption uppercase text-umber text-right">
                        Est. Cost
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline bg-white">
                    {CONSULTING_VALUATION.map((row) => (
                      <tr key={row.phase}>
                        <td className="py-4 px-4 font-medium text-body text-charcoal">
                          {row.phase}
                        </td>
                        <td className="py-4 px-4 text-caption text-umber">{row.scope}</td>
                        <td className="py-4 px-4 font-mono text-caption text-umber whitespace-nowrap">
                          {row.timeline}
                        </td>
                        <td className="py-4 px-4 font-mono text-caption font-semibold text-charcoal text-right whitespace-nowrap">
                          {row.estimatedCost}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-sage-bg/70 border border-sage/20 rounded-3xl p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-caption uppercase text-sage-ink">
                    Total Enterprise Agency Estimate
                  </p>
                  <p className="font-serif text-h2 text-charcoal mt-0.5">
                    $97,000 – $163,000 · 12–17 Weeks
                  </p>
                </div>
                <span className="text-caption text-sage-ink bg-white px-4 py-2 rounded-full border border-sage/20">
                  Vibe-Coded MVP Built in Hours
                </span>
              </div>
            </div>
          )}

          {activeSection === 'resume' && (
            <div className="flex flex-col gap-6">
              <div>
                <span className="font-mono text-caption uppercase text-sage-ink">
                  Section 06 · Career Differentiation
                </span>
                <h2 className="font-serif text-h1 text-charcoal mt-1">
                  College Application &amp; Resume Strategy
                </h2>
                <p className="text-body text-umber mt-2">
                  Most student portfolios feature generic CRUD apps or thin ChatGPT wrappers. This
                  project proves you understand <strong>real-world domain constraints</strong>,
                  explainable AI, and algorithmic fairness.
                </p>
              </div>

              <div className="bg-alabaster border border-hairline rounded-3xl p-6 flex flex-col gap-3">
                <h3 className="font-serif text-h3 text-charcoal">
                  High-Impact Resume Bullet Examples
                </h3>
                <ul className="flex flex-col gap-3 text-body text-charcoal">
                  <li className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-sage mt-2 shrink-0" />
                    <span>
                      Engineered a <strong>Skills-Based Candidate Screening Agent</strong> in React
                      and strict TypeScript that maps unstructured resumes to canonical O*NET/ESCO
                      taxonomies, surfacing transferable non-traditional talent missed by keyword
                      ATS filters.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-sage mt-2 shrink-0" />
                    <span>
                      Designed a <strong>deterministic, auditable fit-scoring engine</strong>{' '}
                      separating verified execution evidence from keyword stuffing, generating
                      verbatim resume citations and gap-targeted interview probes for EEOC
                      transparency.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-sage mt-2 shrink-0" />
                    <span>
                      Constructed a 16-candidate adversarial synthetic benchmark across 4 hiring
                      archetypes to validate precision, recall of career switchers, and resistance
                      to prompt/keyword gaming.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="bg-terracotta-bg/50 border border-terracotta/20 rounded-3xl p-6">
                <h3 className="font-serif text-h3 text-terracotta-ink mb-2">
                  How to Talk About It in Interviews &amp; Essays
                </h3>
                <p className="text-body text-charcoal leading-relaxed">
                  Emphasize <strong>why you kept math out of the LLM</strong>. Explain that asking
                  an LLM for a 1–100 score is non-deterministic and legally risky in hiring—so you
                  separated <em>semantic extraction</em> from <em>deterministic scoring</em>. That
                  single architectural insight immediately signals senior-level product thinking.
                </p>
              </div>
            </div>
          )}

          {activeSection === 'prompts' && (
            <div className="flex flex-col gap-5">
              <div>
                <span className="font-mono text-caption uppercase text-sage-ink">
                  Section 07 · Reproducible Playbook
                </span>
                <h2 className="font-serif text-h1 text-charcoal mt-1 flex items-center gap-3">
                  <Code2 className="w-7 h-7 text-sage shrink-0" />
                  AI Vibe-Coding Prompt Runway
                </h2>
                <p className="text-body text-umber mt-1">
                  Click any prompt block below to inspect or copy the exact sequential prompts from{' '}
                  <code className="font-mono text-caption bg-linen px-2 py-0.5 rounded">
                    prompts.md
                  </code>{' '}
                  used to build this product from Tier 1 to Tier 3.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {VIBE_CODING_PROMPTS.map((item) => {
                  const isOpen = openPromptId === item.id;
                  const isCopied = copiedPromptId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="bg-alabaster border border-hairline rounded-2xl overflow-hidden transition-all"
                    >
                      <div className="flex items-center justify-between gap-3 px-4 py-3.5 bg-white">
                        <button
                          type="button"
                          onClick={() => setOpenPromptId(isOpen ? '' : item.id)}
                          className="flex items-center gap-3 text-left flex-1 min-w-0"
                        >
                          <span className="font-mono text-caption font-semibold px-2.5 py-1 rounded-full bg-sage-bg text-sage-ink shrink-0">
                            {item.id}
                          </span>
                          <div className="min-w-0">
                            <p className="font-sans text-body font-semibold text-charcoal truncate">
                              {item.title}
                            </p>
                            <p className="font-mono text-[10px] uppercase text-taupe">
                              {item.tier}
                            </p>
                          </div>
                        </button>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleCopyPrompt(item.id, item.promptText)}
                            aria-label={`Copy ${item.title}`}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-caption font-medium transition-colors ${
                              isCopied
                                ? 'bg-sage-bg text-sage-ink'
                                : 'bg-linen text-umber hover:bg-linen-hover hover:text-charcoal'
                            }`}
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                Copy
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => setOpenPromptId(isOpen ? '' : item.id)}
                            aria-label={isOpen ? 'Collapse prompt' : 'Expand prompt'}
                            className="p-1.5 rounded-full text-umber hover:bg-linen-hover hover:text-charcoal"
                          >
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      {isOpen && (
                        <div className="p-4 border-t border-hairline">
                          <pre className="bg-charcoal text-alabaster font-mono text-caption leading-relaxed p-5 rounded-2xl overflow-x-auto whitespace-pre-wrap">
                            {item.promptText}
                          </pre>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeSection === 'enhancements' && (
            <div className="flex flex-col gap-6">
              <div>
                <span className="font-mono text-caption uppercase text-sage-ink">
                  Section 08 · Future Roadmap
                </span>
                <h2 className="font-serif text-h1 text-charcoal mt-1">
                  Further Enhancements &amp; Enterprise Extensions
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    title: 'Live ATS Integrations (Greenhouse, Lever, Workday)',
                    desc: 'Ingest real-time applicants via webhooks and write structured skill-evidence briefs directly back to recruiter scorecards.',
                  },
                  {
                    title: 'Blind / De-Biased Review Mode',
                    desc: 'One-click toggle to redact candidate names, school prestige, and employer brands during initial screening to further reduce unconscious bias.',
                  },
                  {
                    title: 'Vector Embeddings over Full ESCO / O*NET Graph',
                    desc: 'Use semantic embeddings + broader/narrower ESCO skill hierarchies to discover nuanced cross-industry transferability automatically.',
                  },
                  {
                    title: 'Candidate Coaching & Upskilling Reports',
                    desc: 'Generate constructive, skill-gap-based feedback packets for near-miss or internal-mobility applicants with recommended courses.',
                  },
                  {
                    title: 'Human-in-the-Loop Calibration & Override Logs',
                    desc: 'Let recruiters approve or dispute AI skill claims with mandatory rationale notes stored in an immutable compliance audit trail.',
                  },
                  {
                    title: 'Adverse-Impact & Calibration Analytics',
                    desc: 'Recharts executive dashboards tracking archetype conversion rates, most common requisition skill gaps, and JD calibration insights.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="bg-alabaster border border-hairline rounded-3xl p-5"
                  >
                    <h3 className="font-serif text-h3 text-charcoal mb-1.5">{item.title}</h3>
                    <p className="text-body text-umber leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

