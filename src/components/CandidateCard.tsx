import React from 'react';
import { AlertCircle, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { CandidateArchetype, CandidateFitResult } from '../types/screening';

interface CandidateCardProps {
  result: CandidateFitResult;
  isSelected: boolean;
  onSelect: () => void;
}

function getArchetypeStyle(archetype: CandidateArchetype): string {
  switch (archetype) {
    case 'Non-Traditional High-Fit':
      return 'bg-sage-bg text-sage-ink border-sage/20';
    case 'Traditional Strong Fit':
      return 'bg-slateinfo-bg text-slateinfo-ink border-slateinfo-ink/15';
    case 'Partial Fit (Clear Skill Gaps)':
      return 'bg-terracotta-bg text-terracotta-ink border-terracotta/20';
    case 'Keyword-Stuffed / Low Evidence':
      return 'bg-clay-bg text-clay-ink border-clay-ink/20';
  }
}

function getScoreRingStyle(score: number): string {
  if (score >= 75) return 'bg-sage-bg text-sage-ink border-sage/25';
  if (score >= 50) return 'bg-terracotta-bg text-terracotta-ink border-terracotta/25';
  return 'bg-clay-bg text-clay-ink border-clay-ink/25';
}

export const CandidateCard: React.FC<CandidateCardProps> = ({
  result,
  isSelected,
  onSelect,
}) => {
  const {
    candidate,
    fitScore,
    essentialMatchedCount,
    essentialTotalCount,
    skillGaps,
  } = result;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full text-left editorial-card-interactive p-6 ${
        isSelected ? 'ring-2 ring-sage border-sage shadow-editorial-hover' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          {/* Badges Row */}
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-caption border ${getArchetypeStyle(
                candidate.archetype
              )}`}
            >
              {candidate.archetype === 'Non-Traditional High-Fit' && (
                <Sparkles className="w-3 h-3" />
              )}
              {candidate.archetype}
            </span>
            {candidate.isSimulated && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-caption font-mono bg-linen text-umber border border-hairline">
                Simulated
              </span>
            )}
          </div>

          {/* Name & Title */}
          <h3 className="font-serif text-h2 text-charcoal leading-snug">
            {candidate.fullName}
          </h3>
          <p className="text-body text-umber mt-0.5">
            {candidate.currentTitle} ·{' '}
            <span className="text-taupe">{candidate.location}</span>
          </p>
        </div>

        {/* Fit Score Pill */}
        <div
          className={`flex flex-col items-center justify-center rounded-2xl border px-4 py-2.5 shrink-0 ${getScoreRingStyle(
            fitScore
          )}`}
        >
          <span className="font-mono text-h2 font-semibold leading-none">
            {fitScore}%
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider mt-1 opacity-80">
            Fit Score
          </span>
        </div>
      </div>

      {/* Summary */}
      <p className="text-body text-umber mt-3 line-clamp-2">{candidate.summary}</p>

      {/* Footer Metrics: Essential Coverage & Top Skill Gaps */}
      <div className="mt-5 pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4">
          <div className="inline-flex items-center gap-1.5 text-caption text-charcoal">
            <CheckCircle2 className="w-4 h-4 text-sage" />
            <span>
              Essential Coverage:{' '}
              <strong className="font-mono">
                {essentialMatchedCount}/{essentialTotalCount}
              </strong>
            </span>
          </div>

          {skillGaps.length > 0 ? (
            <div className="inline-flex items-center gap-1.5 text-caption text-terracotta-ink">
              <AlertCircle className="w-4 h-4 text-terracotta" />
              <span>
                Top Gaps:{' '}
                <span className="font-medium">
                  {skillGaps
                    .slice(0, 2)
                    .map((g) => g.skill.preferredLabel)
                    .join(', ')}
                  {skillGaps.length > 2 ? ` +${skillGaps.length - 2}` : ''}
                </span>
              </span>
            </div>
          ) : (
            <span className="text-caption text-sage-ink font-medium">
              All active target skills evidenced
            </span>
          )}
        </div>

        <span className="inline-flex items-center gap-1 text-caption font-medium text-sage group-hover:text-sage-hover">
          Inspect Audit
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </button>
  );
};

