import {
  Candidate,
  CandidateArchetype,
  CandidateSkillClaim,
  TargetSkill,
} from '../types/screening';

const ACTION_OUTCOME_VERBS = [
  'built',
  'designed',
  'implemented',
  'automated',
  'led',
  'orchestrated',
  'reduced',
  'increased',
  'improved',
  'deployed',
  'created',
  'managed',
  'developed',
  'migrated',
  'architected',
  'launched',
  'optimized',
  'evaluated',
  'audited',
  'established',
  'delivered',
  'streamlined',
  'scaled',
  'analyzed',
  'modeled',
];

function isCommaSeparatedSkillsLine(line: string): boolean {
  const trimmed = line.trim();
  const commaCount = (trimmed.match(/,/g) ?? []).length;
  const startsWithSkillsHeader = /^(skills|technologies|tools|core competencies|technical skills)\s*:/i.test(
    trimmed
  );
  if (startsWithSkillsHeader && commaCount >= 2) return true;
  if (commaCount >= 3 && trimmed.length < 180 && !/[.;]\s+[A-Z]/.test(trimmed)) {
    const lower = trimmed.toLowerCase();
    const hasActionVerb = ACTION_OUTCOME_VERBS.some((v) =>
      new RegExp(`\\b${v}\\b`, 'i').test(lower)
    );
    return !hasActionVerb;
  }
  return false;
}

function hasActionOrQuantifiedEvidence(line: string): boolean {
  const lower = line.toLowerCase();
  const hasActionVerb = ACTION_OUTCOME_VERBS.some((v) =>
    new RegExp(`\\b${v}\\b`, 'i').test(lower)
  );
  const hasMetric = /\b\d+(%|x|\+|k|m|\s*(hours|hrs|days|weeks|months|users|pipelines|models|teams))\b/i.test(
    line
  );
  return hasActionVerb || hasMetric;
}

/**
 * Local client-side rule matcher for the Tier 1 "Test Custom Resume" sandbox.
 * Separates verified execution evidence in experience bullets from keyword-only lists.
 */
export function matchResumeLocally(
  fullName: string,
  currentTitle: string,
  rawResumeText: string,
  requisitionId: string,
  targetSkills: TargetSkill[]
): Candidate {
  const lines = rawResumeText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const skillClaims: CandidateSkillClaim[] = [];
  let verifiedCount = 0;
  let transferableCount = 0;
  let keywordOnlyCount = 0;

  for (const skill of targetSkills) {
    const terms = [skill.preferredLabel, ...skill.synonyms];
    let bestMatch: {
      matchType: 'verified_evidence' | 'transferable_adjacent' | 'keyword_only';
      quote: string;
      matchedTerm: string;
      isExactLabel: boolean;
    } | null = null;

    for (const line of lines) {
      const lowerLine = line.toLowerCase();
      const matchedTerm = terms.find((term) => lowerLine.includes(term.toLowerCase()));
      if (!matchedTerm) continue;

      const isExactLabel = matchedTerm.toLowerCase() === skill.preferredLabel.toLowerCase();
      const isListLine = isCommaSeparatedSkillsLine(line);
      const hasEvidence = !isListLine && hasActionOrQuantifiedEvidence(line);

      let candidateType: 'verified_evidence' | 'transferable_adjacent' | 'keyword_only';
      if (hasEvidence) {
        candidateType = isExactLabel ? 'verified_evidence' : 'transferable_adjacent';
      } else {
        candidateType = 'keyword_only';
      }

      const rank = {
        verified_evidence: 3,
        transferable_adjacent: 2,
        keyword_only: 1,
      };

      if (!bestMatch || rank[candidateType] > rank[bestMatch.matchType]) {
        bestMatch = {
          matchType: candidateType,
          quote: line.replace(/^[-•*]\s*/, ''),
          matchedTerm,
          isExactLabel,
        };
      }
    }

    if (bestMatch) {
      if (bestMatch.matchType === 'verified_evidence') verifiedCount += 1;
      else if (bestMatch.matchType === 'transferable_adjacent') transferableCount += 1;
      else keywordOnlyCount += 1;

      const reasoning =
        bestMatch.matchType === 'verified_evidence'
          ? `Matched canonical skill "${bestMatch.matchedTerm}" inside an action-oriented experience bullet.`
          : bestMatch.matchType === 'transferable_adjacent'
            ? `Mapped adjacent phrasing "${bestMatch.matchedTerm}" with demonstrated execution context to ${skill.preferredLabel}.`
            : `Term "${bestMatch.matchedTerm}" appears only in a skills list or without concrete execution outcomes.`;

      skillClaims.push({
        skillId: skill.id,
        matchType: bestMatch.matchType,
        confidence:
          bestMatch.matchType === 'verified_evidence'
            ? 0.9
            : bestMatch.matchType === 'transferable_adjacent'
              ? 0.78
              : 0.42,
        evidenceQuote: bestMatch.quote,
        reasoning,
      });
    }
  }

  let archetype: CandidateArchetype = 'Partial Fit (Clear Skill Gaps)';
  if (keywordOnlyCount > verifiedCount + transferableCount && keywordOnlyCount >= 2) {
    archetype = 'Keyword-Stuffed / Low Evidence';
  } else if (transferableCount >= verifiedCount && transferableCount >= 2) {
    archetype = 'Non-Traditional High-Fit';
  } else if (verifiedCount >= 3) {
    archetype = 'Traditional Strong Fit';
  }

  return {
    id: `sim-${Date.now()}`,
    requisitionId,
    fullName: fullName.trim() || 'Simulated Candidate',
    currentTitle: currentTitle.trim() || 'Custom Resume Submission',
    location: 'Local Sandbox',
    yearsExperience: 5,
    archetype,
    isSimulated: true,
    summary: `Locally evaluated custom resume: ${verifiedCount} verified, ${transferableCount} transferable, and ${keywordOnlyCount} keyword-only skill signals detected.`,
    rawResumeText,
    skillClaims,
  };
}

