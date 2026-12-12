import React, { useMemo, useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import { INITIAL_CANDIDATES, INITIAL_REQUISITIONS } from './data/mockScreeningData';
import { calculateCandidateFit } from './lib/scoringEngine';
import { matchResumeLocally } from './lib/localResumeMatcher';
import {
  Candidate,
  CandidateFilter,
  Requisition,
  SkillWeightTier,
} from './types/screening';
import { HeaderBar } from './components/HeaderBar';
import { RequisitionSidebar } from './components/RequisitionSidebar';
import { CandidateCard } from './components/CandidateCard';
import { CandidateAuditDrawer } from './components/CandidateAuditDrawer';
import { LocalSandboxModal } from './components/LocalSandboxModal';
import { AboutPage } from './components/AboutPage';

const FILTER_OPTIONS: { id: CandidateFilter; label: string }[] = [
  { id: 'all', label: 'All Candidates' },
  { id: 'non_traditional', label: 'Non-Traditional Gems' },
  { id: 'score_75_plus', label: 'Score ≥ 75%' },
];

export function App(): React.ReactElement {
  const [requisitions, setRequisitions] = useState<Requisition[]>(INITIAL_REQUISITIONS);
  const [candidates, setCandidates] = useState<Candidate[]>(INITIAL_CANDIDATES);
  const [activeRequisitionId, setActiveRequisitionId] = useState<string>(
    INITIAL_REQUISITIONS[0].id
  );
  const [selectedCandidateId, setSelectedCandidateId] = useState<string | null>(
    INITIAL_CANDIDATES[0].id
  );
  const [activeFilter, setActiveFilter] = useState<CandidateFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSandboxOpen, setIsSandboxOpen] = useState<boolean>(false);
  const [isAboutOpen, setIsAboutOpen] = useState<boolean>(false);

  const activeRequisition = useMemo(
    () =>
      requisitions.find((r) => r.id === activeRequisitionId) ?? requisitions[0],
    [requisitions, activeRequisitionId]
  );

  const hasCustomWeights = useMemo(() => {
    const initialReq = INITIAL_REQUISITIONS.find((r) => r.id === activeRequisition.id);
    if (!initialReq) return false;
    return activeRequisition.targetSkills.some((skill, idx) => {
      const orig = initialReq.targetSkills[idx];
      return orig && orig.weightTier !== skill.weightTier;
    });
  }, [activeRequisition]);

  // Score and sort all candidates for the active requisition
  const scoredCandidates = useMemo(() => {
    return candidates
      .filter((c) => c.requisitionId === activeRequisition.id)
      .map((candidate) => calculateCandidateFit(candidate, activeRequisition.targetSkills))
      .sort((a, b) => b.fitScore - a.fitScore);
  }, [candidates, activeRequisition]);

  // Apply filter pills and search query
  const filteredResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return scoredCandidates.filter((result) => {
      if (
        activeFilter === 'non_traditional' &&
        result.candidate.archetype !== 'Non-Traditional High-Fit'
      ) {
        return false;
      }
      if (activeFilter === 'score_75_plus' && result.fitScore < 75) {
        return false;
      }
      if (!q) return true;
      const hay = [
        result.candidate.fullName,
        result.candidate.currentTitle,
        result.candidate.archetype,
        result.candidate.summary,
        ...result.matchedSkills.map((m) => m.skill.preferredLabel),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [scoredCandidates, activeFilter, searchQuery]);

  // KPI metrics for header
  const kpis = useMemo(() => {
    const total = scoredCandidates.length;
    const gems = scoredCandidates.filter(
      (r) => r.candidate.archetype === 'Non-Traditional High-Fit' && r.fitScore >= 70
    ).length;
    const avg =
      total > 0
        ? Math.round(scoredCandidates.reduce((sum, r) => sum + r.fitScore, 0) / total)
        : 0;
    return { total, gems, avg };
  }, [scoredCandidates]);

  const selectedResult = useMemo(
    () => scoredCandidates.find((r) => r.candidate.id === selectedCandidateId) ?? null,
    [scoredCandidates, selectedCandidateId]
  );

  const handleSelectRequisition = (reqId: string) => {
    setActiveRequisitionId(reqId);
    setActiveFilter('all');
    setSearchQuery('');
    const firstForReq = candidates.find((c) => c.requisitionId === reqId);
    setSelectedCandidateId(firstForReq ? firstForReq.id : null);
  };

  const handleChangeSkillWeight = (skillId: string, tier: SkillWeightTier) => {
    setRequisitions((prev) =>
      prev.map((req) => {
        if (req.id !== activeRequisition.id) return req;
        return {
          ...req,
          targetSkills: req.targetSkills.map((s) =>
            s.id === skillId ? { ...s, weightTier: tier } : s
          ),
        };
      })
    );
  };

  const handleResetWeights = () => {
    const initialReq = INITIAL_REQUISITIONS.find((r) => r.id === activeRequisition.id);
    if (!initialReq) return;
    setRequisitions((prev) =>
      prev.map((req) => (req.id === activeRequisition.id ? initialReq : req))
    );
  };

  const handleSubmitCustomResume = (
    fullName: string,
    currentTitle: string,
    rawResumeText: string
  ) => {
    const simulatedCandidate = matchResumeLocally(
      fullName,
      currentTitle,
      rawResumeText,
      activeRequisition.id,
      activeRequisition.targetSkills
    );
    setCandidates((prev) => [simulatedCandidate, ...prev]);
    setSelectedCandidateId(simulatedCandidate.id);
    setActiveFilter('all');
    setSearchQuery('');
  };

  if (isAboutOpen) {
    return <AboutPage onClose={() => setIsAboutOpen(false)} />;
  }

  return (
    <div className="min-h-screen bg-alabaster text-charcoal flex flex-col">
      <HeaderBar
        requisitions={requisitions}
        activeRequisitionId={activeRequisition.id}
        onSelectRequisition={handleSelectRequisition}
        totalApplicants={kpis.total}
        nonTraditionalGems={kpis.gems}
        avgFitScore={kpis.avg}
        onOpenSandbox={() => setIsSandboxOpen(true)}
        onOpenAbout={() => setIsAboutOpen(true)}
      />

      {/* 3-Column Recruiter Workspace */}
      <div className="flex-1 max-w-[1600px] w-full mx-auto grid grid-cols-1 lg:grid-cols-[320px_1fr] xl:grid-cols-[320px_1fr_440px]">
        {/* Left Column: Requisition & Target Skills */}
        <RequisitionSidebar
          requisition={activeRequisition}
          onChangeSkillWeight={handleChangeSkillWeight}
          onResetWeights={handleResetWeights}
          hasCustomWeights={hasCustomWeights}
        />

        {/* Center Column: Ranked Candidate Feed */}
        <main className="p-6 lg:p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-caption uppercase text-taupe">
              Ranked Shortlist · Deterministic Scoring
            </span>
            <h2 className="font-serif text-h1 text-charcoal">
              Candidate Evidence Feed
            </h2>
          </div>

          {/* Filter Pills & Search Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 bg-linen p-1.5 rounded-full border border-hairline">
              {FILTER_OPTIONS.map((opt) => {
                const isActive = activeFilter === opt.id;
                if (isAboutOpen) {
    return <AboutPage onClose={() => setIsAboutOpen(false)} />;
  }

  return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setActiveFilter(opt.id)}
                    className={
                      isActive ? 'linen-nav-pill-active' : 'linen-nav-pill'
                    }
                  >
                    {opt.id === 'non_traditional' && (
                      <Sparkles className="w-3.5 h-3.5 text-sage" />
                    )}
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="relative flex-1 min-w-[220px] max-w-sm">
              <Search className="w-4 h-4 text-taupe absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search candidates, titles, or skills..."
                className="w-full rounded-2xl bg-white border border-hairline pl-10 pr-4 py-2.5 text-body text-charcoal placeholder:text-taupe shadow-nav-pill focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage"
              />
            </div>
          </div>

          {/* Candidate Cards */}
          <div className="flex flex-col gap-5">
            {filteredResults.length > 0 ? (
              filteredResults.map((result) => (
                <CandidateCard
                  key={result.candidate.id}
                  result={result}
                  isSelected={result.candidate.id === selectedCandidateId}
                  onSelect={() => setSelectedCandidateId(result.candidate.id)}
                />
              ))
            ) : (
              <div className="editorial-card p-10 text-center">
                <p className="font-serif text-h3 text-charcoal mb-1">
                  No matching candidates
                </p>
                <p className="text-body text-umber">
                  Try clearing your search query or switching back to All Candidates.
                </p>
              </div>
            )}
          </div>
        </main>

        {/* Right Column: Explainable Audit Drawer (Desktop persistent) */}
        <div className="hidden xl:block">
          <CandidateAuditDrawer
            result={selectedResult}
            onClose={() => setSelectedCandidateId(null)}
          />
        </div>
      </div>

      {/* Mobile / Tablet Slide-over Audit Drawer */}
      {selectedResult && (
        <div className="xl:hidden fixed inset-0 z-40 flex justify-end bg-charcoal/45 backdrop-blur-sm">
          <div className="w-full max-w-lg h-full bg-alabaster shadow-editorial-hover overflow-y-auto">
            <CandidateAuditDrawer
              result={selectedResult}
              onClose={() => setSelectedCandidateId(null)}
            />
          </div>
        </div>
      )}

      {/* Local Resume Sandbox Modal */}
      <LocalSandboxModal
        isOpen={isSandboxOpen}
        requisition={activeRequisition}
        onClose={() => setIsSandboxOpen(false)}
        onSubmitResume={handleSubmitCustomResume}
      />
    </div>
  );
}

export default App;

