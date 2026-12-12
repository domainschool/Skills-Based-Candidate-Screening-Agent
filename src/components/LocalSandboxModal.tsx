import React, { useState } from 'react';
import { FileText, Sparkles, X } from 'lucide-react';
import { Requisition } from '../types/screening';

interface LocalSandboxModalProps {
  isOpen: boolean;
  requisition: Requisition;
  onClose: () => void;
  onSubmitResume: (fullName: string, currentTitle: string, rawResumeText: string) => void;
}

const SAMPLE_NON_TRADITIONAL = `ALEX RIVERA — Supply Chain Systems Coordinator
- Built PostgreSQL queries and automated daily batch jobs in Python to reconcile warehouse inventory, cutting stockouts by 22%.
- Designed weekly capacity modeling and executive dashboards for regional operations leadership.
- Implemented role-based access controls and PII masking across partner vendor feeds.`;

const SAMPLE_KEYWORD_STUFFED = `TAYLOR MORGAN — Operations Consultant
SKILLS: SQL, Airflow, Data Pipeline Orchestration, KPI Modeling, Cloud IAM, Data Governance, Python, Executive Stakeholder Communication

EXPERIENCE
- Assisted with team operations and attended weekly meetings.
- Supported general reporting initiatives and coordinated slide decks.`;

export const LocalSandboxModal: React.FC<LocalSandboxModalProps> = ({
  isOpen,
  requisition,
  onClose,
  onSubmitResume,
}) => {
  const [fullName, setFullName] = useState('');
  const [currentTitle, setCurrentTitle] = useState('');
  const [resumeText, setResumeText] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeText.trim()) return;
    onSubmitResume(fullName, currentTitle, resumeText);
    setFullName('');
    setCurrentTitle('');
    setResumeText('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sandbox-modal-title"
    >
      <div className="bg-alabaster border border-hairline rounded-3xl shadow-editorial-hover w-full max-w-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-white border-b border-hairline px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-caption uppercase text-sage-ink">
              Tier 1 · Zero-API Local Sandbox
            </span>
            <h2 id="sandbox-modal-title" className="font-serif text-h2 text-charcoal mt-0.5">
              Test Custom Resume
            </h2>
            <p className="text-body text-umber mt-1">
              Evaluate any raw resume against{' '}
              <strong className="text-charcoal font-medium">{requisition.title}</strong> using
              local taxonomy synonym &amp; evidence-verb rules.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-full p-2 text-umber hover:bg-linen-hover hover:text-charcoal transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="sandbox-name"
                className="block text-caption font-medium text-umber mb-1.5"
              >
                Candidate Name
              </label>
              <input
                id="sandbox-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., Alex Rivera"
                className="w-full rounded-2xl bg-white border border-hairline px-4 py-2.5 text-body text-charcoal placeholder:text-taupe focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage"
              />
            </div>

            <div>
              <label
                htmlFor="sandbox-title"
                className="block text-caption font-medium text-umber mb-1.5"
              >
                Current / Prior Title
              </label>
              <input
                id="sandbox-title"
                type="text"
                value={currentTitle}
                onChange={(e) => setCurrentTitle(e.target.value)}
                placeholder="e.g., Operations Coordinator"
                className="w-full rounded-2xl bg-white border border-hairline px-4 py-2.5 text-body text-charcoal placeholder:text-taupe focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage"
              />
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <label
                htmlFor="sandbox-resume"
                className="block text-caption font-medium text-umber"
              >
                Paste Raw Resume Text
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFullName('Alex Rivera');
                    setCurrentTitle('Supply Chain Systems Coordinator');
                    setResumeText(SAMPLE_NON_TRADITIONAL);
                  }}
                  className="text-caption text-sage-ink bg-sage-bg px-3 py-1 rounded-full hover:opacity-85 transition-opacity"
                >
                  Load Non-Traditional Sample
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFullName('Taylor Morgan');
                    setCurrentTitle('Operations Consultant');
                    setResumeText(SAMPLE_KEYWORD_STUFFED);
                  }}
                  className="text-caption text-clay-ink bg-clay-bg px-3 py-1 rounded-full hover:opacity-85 transition-opacity"
                >
                  Load Keyword-Stuffed Sample
                </button>
              </div>
            </div>

            <textarea
              id="sandbox-resume"
              rows={8}
              required
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste experience bullets and skills list here..."
              className="w-full rounded-2xl bg-white border border-hairline p-4 text-body text-charcoal placeholder:text-taupe focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage resize-y"
            />
          </div>

          <div className="flex items-center justify-between gap-3 pt-2">
            <span className="inline-flex items-center gap-1.5 text-caption text-taupe">
              <FileText className="w-3.5 h-3.5" />
              Action bullets → Verified · Comma skills lists → Keyword-Only
            </span>
            <div className="flex items-center gap-2.5">
              <button type="button" onClick={onClose} className="botanical-btn-ghost">
                Cancel
              </button>
              <button
                type="submit"
                disabled={!resumeText.trim()}
                className="botanical-btn-terracotta"
              >
                <Sparkles className="w-4 h-4" />
                Score &amp; Add to Feed
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

