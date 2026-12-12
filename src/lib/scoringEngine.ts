import {
  Candidate,
  CandidateFitResult,
  MatchedSkillAudit,
  MissingSkillGap,
  SkillMatchType,
  SkillWeightTier,
  TargetSkill,
} from '../types/screening';

const WEIGHT_MULTIPLIER: Record<SkillWeightTier, number> = {
  essential: 2,
  preferred: 1,
  ignored: 0,
};

const MATCH_CREDIT: Record<SkillMatchType, number> = {
  verified_evidence: 1.0,
  transferable_adjacent: 0.75,
  keyword_only: 0.25,
  missing: 0,
};

/**
 * Deterministic, auditable candidate fit scoring engine.
 * All math is executed in pure TypeScript so every score is 100% reproducible.
 */
export function calculateCandidateFit(
  candidate: Candidate,
  requisitionSkills: TargetSkill[]
): CandidateFitResult {
  const claimMap = new Map(candidate.skillClaims.map((c) => [c.skillId, c]));

  let earnedPoints = 0;
  let maxPossiblePoints = 0;
  let essentialTotalCount = 0;
  let essentialMatchedCount = 0;

  let verifiedCount = 0;
  let transferableCount = 0;
  let keywordOnlyCount = 0;
  let missingCount = 0;

  const matchedSkills: MatchedSkillAudit[] = [];
  const skillGaps: MissingSkillGap[] = [];

  for (const skill of requisitionSkills) {
    const weight = WEIGHT_MULTIPLIER[skill.weightTier];
    if (weight === 0) {
      continue; // Ignored skills are excluded from numerator and denominator
    }

    maxPossiblePoints += weight;
    if (skill.weightTier === 'essential') {
      essentialTotalCount += 1;
    }

    const claim = claimMap.get(skill.id);

    if (!claim) {
      missingCount += 1;
      skillGaps.push({
        skill,
        maxPoints: weight,
        interviewProbeQuestion: skill.interviewProbeQuestion,
      });
      continue;
    }

    const credit = MATCH_CREDIT[claim.matchType];
    const points = Number((credit * weight).toFixed(2));
    earnedPoints += points;

    if (claim.matchType === 'verified_evidence') {
      verifiedCount += 1;
      if (skill.weightTier === 'essential') {
        essentialMatchedCount += 1;
      }
    } else if (claim.matchType === 'transferable_adjacent') {
      transferableCount += 1;
      if (skill.weightTier === 'essential') {
        essentialMatchedCount += 1;
      }
    } else if (claim.matchType === 'keyword_only') {
      keywordOnlyCount += 1;
    }

    matchedSkills.push({
      skill,
      matchType: claim.matchType,
      confidence: claim.confidence,
      evidenceQuote: claim.evidenceQuote,
      reasoning: claim.reasoning,
      earnedPoints: points,
      maxPoints: weight,
    });
  }

  // Sort matched skills: essential first, then verified -> transferable -> keyword_only
  const matchOrder: Record<Exclude<SkillMatchType, 'missing'>, number> = {
    verified_evidence: 0,
    transferable_adjacent: 1,
    keyword_only: 2,
  };

  matchedSkills.sort((a, b) => {
    if (a.skill.weightTier !== b.skill.weightTier) {
      return a.skill.weightTier === 'essential' ? -1 : 1;
    }
    return matchOrder[a.matchType] - matchOrder[b.matchType];
  });

  // Sort gaps: essential gaps first
  skillGaps.sort((a, b) => {
    if (a.skill.weightTier !== b.skill.weightTier) {
      return a.skill.weightTier === 'essential' ? -1 : 1;
    }
    return a.skill.preferredLabel.localeCompare(b.skill.preferredLabel);
  });

  const roundedEarned = Number(earnedPoints.toFixed(2));
  const fitScore =
    maxPossiblePoints > 0 ? Math.round((roundedEarned / maxPossiblePoints) * 100) : 0;

  const essentialCoveragePct =
    essentialTotalCount > 0
      ? Math.round((essentialMatchedCount / essentialTotalCount) * 100)
      : 100;

  const auditFormula =
    maxPossiblePoints > 0
      ? `${roundedEarned} / ${maxPossiblePoints} weighted pts (${verifiedCount} verified × 1.0, ${transferableCount} transferable × 0.75, ${keywordOnlyCount} keyword-only × 0.25, ${missingCount} missing × 0) = ${fitScore}%`
      : 'No active skills selected (all skills set to Ignored).';

  return {
    candidate,
    fitScore,
    earnedPoints: roundedEarned,
    maxPossiblePoints,
    essentialMatchedCount,
    essentialTotalCount,
    essentialCoveragePct,
    matchedSkills,
    skillGaps,
    auditFormula,
  };
}

