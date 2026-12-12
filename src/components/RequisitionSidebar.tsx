import React from 'react';
import { BookOpen, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { Requisition, SkillWeightTier, TargetSkill } from '../types/screening';

interface RequisitionSidebarProps {
  requisition: Requisition;
  onChangeSkillWeight: (skillId: string, tier: SkillWeightTier) => void;
  onResetWeights: () => void;
  hasCustomWeights: boolean;
}

const TIER_OPTIONS: { value: SkillWeightTier; label: string; short: string }[] = [
  { value: 'essential', label: 'Essential (2×)', short: '2×' },
  { value: 'preferred', label: 'Preferred (1×)', short: '1×' },
  { value: 'ignored', label: 'Ignored', short: 'Off' },
];

export const RequisitionSidebar: React.FC<RequisitionSidebarProps> = ({
  requisition,
  onChangeSkillWeight,
  onResetWeights,
  hasCustomWeights,
}) => {
  const essentialSkills = requisition.targetSkills.filter((s) => s.weightTier === 'essential');
  const preferredSkills = requisition.targetSkills.filter((s) => s.weightTier === 'preferred');
  const ignoredSkills = requisition.targetSkills.filter((s) => s.weightTier === 'ignored');

  const renderSkillRow = (skill: TargetSkill) => (
    <div
      key={skill.id}
      className="bg-white rounded-2xl border border-hairline p-4 shadow-nav-pill transition-all duration-150"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <p className="font-sans text-body font-medium text-charcoal leading-snug">
            {skill.preferredLabel}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <span className="font-mono text-caption px-2 py-0.5 rounded-full bg-slateinfo-bg text-slateinfo-ink">
              {skill.taxonomyCode}
            </span>
            <span className="text-caption text-taupe">{skill.category}</span>
          </div>
        </div>
      </div>

      {/* Tactile Linen Weight Toggle */}
      <div
        className="mt-3 grid grid-cols-3 gap-1 bg-linen p-1 rounded-full border border-hairline/80"
        role="group"
        aria-label={`Weight for ${skill.preferredLabel}`}
      >
        {TIER_OPTIONS.map((opt) => {
          const isActive = skill.weightTier === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChangeSkillWeight(skill.id, opt.value)}
              className={`rounded-full py-1 px-2 text-caption font-medium transition-all duration-150 ${
                isActive
                  ? opt.value === 'essential'
                    ? 'bg-sage text-alabaster shadow-sm'
                    : opt.value === 'preferred'
                      ? 'bg-white text-charcoal border border-hairline shadow-sm'
                      : 'bg-white text-taupe border border-hairline shadow-sm'
                  : 'text-umber hover:bg-linen-hover hover:text-charcoal'
              }`}
            >
              {opt.value === 'essential'
                ? 'Essential'
                : opt.value === 'preferred'
                  ? 'Preferred'
                  : 'Ignored'}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <aside className="bg-linen border-r border-hairline p-6 flex flex-col gap-6 lg:min-h-[calc(100vh-73px)]">
      {/* Requisition Overview */}
      <div className="bg-white rounded-3xl border border-hairline p-5 shadow-editorial">
        <div className="flex items-center gap-2 text-taupe mb-2">
          <BookOpen className="w-4 h-4 text-sage" />
          <span className="font-mono text-caption uppercase">{requisition.department}</span>
        </div>
        <h2 className="font-serif text-h3 text-charcoal mb-1">{requisition.title}</h2>
        <p className="text-caption text-taupe mb-3">{requisition.location}</p>
        <p className="text-body text-umber leading-relaxed">{requisition.summary}</p>
      </div>

      {/* Target Taxonomy Skills Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-sage" />
          <h3 className="font-serif text-h3 text-charcoal">Target Skill Profile</h3>
        </div>
        {hasCustomWeights && (
          <button
            type="button"
            onClick={onResetWeights}
            className="inline-flex items-center gap-1.5 text-caption text-terracotta hover:text-terracotta-hover font-medium transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        )}
      </div>

      {/* Essential Skills */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-caption uppercase text-sage-ink">
            Essential Skills · 2× Weight
          </span>
          <span className="font-mono text-caption text-taupe">{essentialSkills.length}</span>
        </div>
        {essentialSkills.length > 0 ? (
          essentialSkills.map(renderSkillRow)
        ) : (
          <p className="text-caption text-taupe italic px-2">No essential skills active.</p>
        )}
      </div>

      {/* Preferred Skills */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-caption uppercase text-umber">
            Preferred Skills · 1× Weight
          </span>
          <span className="font-mono text-caption text-taupe">{preferredSkills.length}</span>
        </div>
        {preferredSkills.length > 0 ? (
          preferredSkills.map(renderSkillRow)
        ) : (
          <p className="text-caption text-taupe italic px-2">No preferred skills active.</p>
        )}
      </div>

      {/* Ignored Skills */}
      {ignoredSkills.length > 0 && (
        <div className="flex flex-col gap-3 opacity-80">
          <div className="flex items-center justify-between">
            <span className="font-mono text-caption uppercase text-taupe">
              Ignored · 0× Weight
            </span>
            <span className="font-mono text-caption text-taupe">{ignoredSkills.length}</span>
          </div>
          {ignoredSkills.map(renderSkillRow)}
        </div>
      )}
    </aside>
  );
};

