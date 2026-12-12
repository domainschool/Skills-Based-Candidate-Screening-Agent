import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  FileText,
  HelpCircle,
  Quote,
  Sparkles,
  X,
} from 'lucide-react';
import { CandidateFitResult, MatchedSkillAudit } from '../types/screening';

interface CandidateAuditDrawerProps {
  result: CandidateFitResult | null;
  onClose: () => void;
}

type DrawerTab = 'audit' | 'resume';

function getMatchBadge(matchType: MatchedSkillAudit['matchType']): {
  label: string;
  classes: string;
} {
  switch (matchType) {
    case 'verified_evidence':
      return {
        label: 'Exact · Verified Evidence',
        classes: 'bg-sage-bg text-sage-ink border-sage/20',
      };
    case 'transferable_adjacent':
      return {
        label: 'Transferable / Adjacent',
        classes: 'bg-terracotta-bg text-terracotta-ink border-terracotta/20',
      };
    case 'keyword_only':
      return {
        label: 'Weak · Keyword-Only',
        classes: 'bg-clay-bg text-clay-ink border-clay-ink/20',
      };
  }
}

/**
 * Renders raw resume text with verbatim evidence quotes highlighted inline.
 */
function renderHighlightedResume(
  rawText: string,
  matchedSkills: MatchedSkillAudit[]
): React.ReactNode {
  const uniqueQuotes = Array.from(
    new Set(
      matchedSkills
        .map((m) => ({ quote: m.evidenceQuote.trim(), matchType: m.matchType }))
        .filter((item) => item.quote.length > 8)
    )
  );

  // Deduplicate by quote string, keeping highest-priority matchType
  const quoteMap = new Map<string, MatchedSkillAudit['matchType']>();
  for (const item of uniqueQuotes) {
    if (!quoteMap.has(item.quote)) {
      quoteMap.set(item.quote, item.matchType);
    }
  }

  const quotes = Array.from(quoteMap.entries()).sort((a, b) => b[0].length - a[0].length);
  if (quotes.length === 0) {
    return rawText;
  }

  interface Segment {
    text: string;
    highlight?: MatchedSkillAudit['matchType'];
  }

  let segments: Segment[] = [{ text: rawText }];

  for (const [quote, matchType] of quotes) {
    const nextSegments: Segment[] = [];
    for (const seg of segments) {
      if (seg.highlight) {
        nextSegments.push(seg);
        continue;
      }
      const idx = seg.text.indexOf(quote);
      if (idx === -1) {
        nextSegments.push(seg);
        continue;
      }
      if (idx > 0) {
        nextSegments.push({ text: seg.text.slice(0, idx) });
      }
      nextSegments.push({ text: quote, highlight: matchType });
      const after = seg.text.slice(idx + quote.length);
      if (after.length > 0) {
        nextSegments.push({ text: after });
      }
    }
    segments = nextSegments;
  }

  return segments.map((seg, i) => {
    if (!seg.highlight) {
      return <React.Fragment key={i}>{seg.text}</React.Fragment>;
    }
    const highlightClass =
      seg.highlight === 'verified_evidence'
        ? 'bg-sage-bg text-sage-ink border-b border-sage/40 px-1 rounded'
        : seg.highlight === 'transferable_adjacent'
          ? 'bg-terracotta-bg text-terracotta-ink border-b border-terracotta/40 px-1 rounded'
          : 'bg-clay-bg text-clay-ink border-b border-clay-ink/40 px-1 rounded';

    return (
      <mark key={i} className={highlightClass}>
        {seg.text}
      </mark>
    );
  });
}

export const CandidateAuditDrawer: React.FC<CandidateAuditDrawerProps> = ({
  result,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<DrawerTab>('audit');

  const highlightedResume = useMemo(() => {
    if (!result) return null;
    return renderHighlightedResume(result.candidate.rawResumeText, result.matchedSkills);
  }, [result]);

  if (!result) {
    return (
      <aside className="hidden xl:flex flex-col items-center justify-center bg-linen/60 border-l border-hairline p-8 text-center">
        <div className="w-12 h-12 rounded-full bg-white border border-hairline flex items-center justify-center shadow-nav-pill mb-4">
          <FileText className="w-5 h-5 text-sage" />
        </div>
        <h3 className="font-serif text-h3 text-charcoal mb-2">Explainable Audit View</h3>
        <p className="text-body text-umber max-w-xs">
          Select any candidate card to inspect taxonomy-grounded skill evidence, missing skill
          gaps, and the deterministic fit-score formula.
        </p>
      </aside>
    );
  }

  const { candidate, fitScore, matchedSkills, skillGaps, auditFormula } = result;

  return (
    <aside className="bg-linen/70 border-l border-hairline flex flex-col h-full xl:sticky xl:top-[73px] xl:max-h-[calc(100vh-73px)] overflow-y-auto">
      {/* Drawer Header */}
      <div className="p-6 bg-white border-b border-hairline sticky top-0 z-10">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="font-mono text-caption uppercase text-taupe">
              Explainable Skill Audit
            </span>
            <h2 className="font-serif text-h2 text-charcoal mt-0.5">
              {candidate.fullName}
            </h2>
            <p className="text-body text-umber">
              {candidate.currentTitle} · {candidate.yearsExperience} yrs
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close audit panel"
            className="rounded-full p-2 text-umber hover:bg-linen-hover hover:text-charcoal transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* View Toggle Pills */}
        <div className="mt-4 inline-flex items-center gap-1 bg-linen p-1 rounded-full border border-hairline">
          <button
            type="button"
            onClick={() => setActiveTab('audit')}
            className={
              activeTab === 'audit'
                ? 'linen-nav-pill-active !py-1.5 !px-3.5 !text-caption'
                : 'linen-nav-pill !py-1.5 !px-3.5 !text-caption'
            }
          >
            <Sparkles className="w-3.5 h-3.5 text-sage" />
            Evidence & Gaps
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('resume')}
            className={
              activeTab === 'resume'
                ? 'linen-nav-pill-active !py-1.5 !px-3.5 !text-caption'
                : 'linen-nav-pill !py-1.5 !px-3.5 !text-caption'
            }
          >
            <FileText className="w-3.5 h-3.5 text-terracotta" />
            Raw Resume Highlights
          </button>
        </div>
      </div>

      {/* Drawer Content */}
      <div className="p-6 flex flex-col gap-6">
        {/* Deterministic Audit Formula Card */}
        <div className="bg-white rounded-3xl border border-hairline p-5 shadow-editorial">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <Calculator className="w-4 h-4 text-sage" />
              <span className="font-mono text-caption uppercase text-umber">
                Deterministic Score Formula
              </span>
            </div>
            <span className="font-mono text-h3 font-semibold text-charcoal">
              {fitScore}%
            </span>
          </div>
          <p className="font-mono text-caption text-umber bg-alabaster border border-hairline rounded-2xl p-3 leading-relaxed">
            {auditFormula}
          </p>
        </div>

        {activeTab === 'audit' ? (
          <>
            {/* Matched Skills Section */}
            <section className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-h3 text-charcoal flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sage" />
                  Matched Skills ({matchedSkills.length})
                </h3>
              </div>

              {matchedSkills.length === 0 ? (
                <div className="bg-white rounded-2xl border border-hairline p-5 text-body text-umber">
                  No active target skills were evidenced in this resume.
                </div>
              ) : (
                matchedSkills.map((item) => {
                  const badge = getMatchBadge(item.matchType);
                  return (
                    <div
                      key={item.skill.id}
                      className="bg-white rounded-3xl border border-hairline p-5 shadow-editorial"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <div>
                          <p className="font-sans text-body font-semibold text-charcoal">
                            {item.skill.preferredLabel}
                          </p>
                          <div className="flex flex-wrap items-center gap-2 mt-1">
                            <span className="font-mono text-caption px-2 py-0.5 rounded-full bg-slateinfo-bg text-slateinfo-ink">
                              {item.skill.taxonomyCode}
                            </span>
                            <span
                              className={`text-caption px-2.5 py-0.5 rounded-full border ${badge.classes}`}
                            >
                              {badge.label}
                            </span>
                          </div>
                        </div>
                        <span className="font-mono text-caption text-umber bg-linen px-2.5 py-1 rounded-full">
                          +{item.earnedPoints} / {item.maxPoints} pts
                        </span>
                      </div>

                      {/* Verbatim Evidence Quote */}
                      <div className="mt-3 bg-alabaster border-l-2 border-sage rounded-r-2xl p-3">
                        <div className="flex items-center gap-1.5 text-caption text-taupe mb-1">
                          <Quote className="w-3 h-3 text-sage" />
                          <span>Verbatim Resume Evidence</span>
                        </div>
                        <p className="text-body text-charcoal italic leading-relaxed">
                          “{item.evidenceQuote}”
                        </p>
                      </div>

                      <p className="text-caption text-umber mt-2.5 leading-relaxed">
                        {item.reasoning}
                      </p>
                    </div>
                  );
                })
              )}
            </section>

            {/* Skill Gaps Section */}
            <section className="flex flex-col gap-3">
              <h3 className="font-serif text-h3 text-charcoal flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-terracotta" />
                Highlighted Skill Gaps ({skillGaps.length})
              </h3>

              {skillGaps.length === 0 ? (
                <div className="bg-sage-bg/70 rounded-3xl border border-sage/20 p-5 text-body text-sage-ink">
                  No missing skills for the current target profile.
                </div>
              ) : (
                skillGaps.map((gap) => (
                  <div
                    key={gap.skill.id}
                    className="bg-white rounded-3xl border border-terracotta/25 p-5 shadow-editorial"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <p className="font-sans text-body font-semibold text-charcoal">
                          {gap.skill.preferredLabel}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="font-mono text-caption px-2 py-0.5 rounded-full bg-slateinfo-bg text-slateinfo-ink">
                            {gap.skill.taxonomyCode}
                          </span>
                          <span className="text-caption px-2.5 py-0.5 rounded-full bg-clay-bg text-clay-ink">
                            {gap.skill.weightTier === 'essential'
                              ? 'Essential Gap (2×)'
                              : 'Preferred Gap (1×)'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 bg-terracotta-bg/50 rounded-2xl p-3.5 border border-terracotta/15">
                      <div className="flex items-center gap-1.5 text-caption font-medium text-terracotta-ink mb-1">
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>Suggested Interview Probe</span>
                      </div>
                      <p className="text-body text-charcoal leading-relaxed">
                        {gap.interviewProbeQuestion}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </section>
          </>
        ) : (
          /* Raw Resume View with Highlighted Spans */
          <section className="bg-white rounded-3xl border border-hairline p-6 shadow-editorial">
            <div className="flex flex-wrap items-center gap-3 mb-4 pb-3 border-b border-hairline">
              <span className="text-caption font-medium text-umber">Legend:</span>
              <span className="text-caption px-2.5 py-0.5 rounded-full bg-sage-bg text-sage-ink">
                Verified Evidence
              </span>
              <span className="text-caption px-2.5 py-0.5 rounded-full bg-terracotta-bg text-terracotta-ink">
                Transferable
              </span>
              <span className="text-caption px-2.5 py-0.5 rounded-full bg-clay-bg text-clay-ink">
                Keyword-Only
              </span>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-body text-charcoal leading-relaxed">
              {highlightedResume}
            </pre>
          </section>
        )}
      </div>
    </aside>
  );
};

