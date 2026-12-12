import React from 'react';
import { BookOpen, ChevronDown, FilePlus2, Sparkles, Users, BarChart3 } from 'lucide-react';
import { Requisition } from '../types/screening';

interface HeaderBarProps {
  requisitions: Requisition[];
  activeRequisitionId: string;
  onSelectRequisition: (id: string) => void;
  totalApplicants: number;
  nonTraditionalGems: number;
  avgFitScore: number;
  onOpenSandbox: () => void;
  onOpenAbout: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  requisitions,
  activeRequisitionId,
  onSelectRequisition,
  totalApplicants,
  nonTraditionalGems,
  avgFitScore,
  onOpenSandbox,
  onOpenAbout,
}) => {
  return (
    <header className="sticky top-0 z-20 bg-alabaster/90 backdrop-blur-md border-b border-hairline">
      <div className="max-w-[1600px] mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        {/* Brand & Requisition Selector */}
        <div className="flex flex-wrap items-center gap-5">
          <div>
            <p className="font-mono text-caption uppercase text-taupe tracking-wider">
              Taxonomy-Grounded Hiring
            </p>
            <h1 className="font-serif text-h2 text-charcoal leading-tight">
              Skills-Based Screening Agent
            </h1>
          </div>

          <div className="h-8 w-px bg-hairline hidden sm:block" />

          <div className="relative">
            <label htmlFor="requisition-select" className="sr-only">
              Active Job Requisition
            </label>
            <select
              id="requisition-select"
              value={activeRequisitionId}
              onChange={(e) => onSelectRequisition(e.target.value)}
              className="appearance-none bg-white border border-hairline rounded-full pl-4 pr-10 py-2 text-body font-medium text-charcoal shadow-nav-pill cursor-pointer focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage transition-all"
            >
              {requisitions.map((req) => (
                <option key={req.id} value={req.id}>
                  {req.title}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-umber pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* KPI Pills & Sandbox Action */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="hidden lg:flex items-center gap-2.5">
            <div className="inline-flex items-center gap-2 bg-linen border border-hairline rounded-full px-3.5 py-1.5">
              <Users className="w-3.5 h-3.5 text-umber" />
              <span className="text-caption text-umber">Applicants</span>
              <span className="font-mono text-caption font-semibold text-charcoal">
                {totalApplicants}
              </span>
            </div>

            <div className="inline-flex items-center gap-2 bg-sage-bg border border-sage/15 rounded-full px-3.5 py-1.5">
              <Sparkles className="w-3.5 h-3.5 text-sage-ink" />
              <span className="text-caption text-sage-ink">Non-Traditional Gems</span>
              <span className="font-mono text-caption font-semibold text-sage-ink">
                {nonTraditionalGems}
              </span>
            </div>

            <div className="inline-flex items-center gap-2 bg-white border border-hairline rounded-full px-3.5 py-1.5 shadow-nav-pill">
              <BarChart3 className="w-3.5 h-3.5 text-terracotta" />
              <span className="text-caption text-umber">Avg Fit</span>
              <span className="font-mono text-caption font-semibold text-charcoal">
                {avgFitScore}%
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenAbout}
            className="botanical-btn-ghost border border-hairline bg-white shadow-nav-pill"
          >
            <BookOpen className="w-4 h-4 text-sage" />
            <span>About</span>
          </button>

          <button
            type="button"
            onClick={onOpenSandbox}
            className="botanical-btn-sage"
          >
            <FilePlus2 className="w-4 h-4" />
            <span>Test Custom Resume</span>
          </button>
        </div>
      </div>
    </header>
  );
};

