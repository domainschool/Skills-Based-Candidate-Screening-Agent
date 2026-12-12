export type TaxonomySource = 'ONET' | 'ESCO';

export type SkillWeightTier = 'essential' | 'preferred' | 'ignored';

export type SkillMatchType =
  | 'verified_evidence'
  | 'transferable_adjacent'
  | 'keyword_only'
  | 'missing';

export type CandidateArchetype =
  | 'Non-Traditional High-Fit'
  | 'Traditional Strong Fit'
  | 'Partial Fit (Clear Skill Gaps)'
  | 'Keyword-Stuffed / Low Evidence';

export interface TargetSkill {
  id: string;
  taxonomyCode: string;
  taxonomySource: TaxonomySource;
  preferredLabel: string;
  category: string;
  weightTier: SkillWeightTier;
  synonyms: string[];
  interviewProbeQuestion: string;
}

export interface Requisition {
  id: string;
  title: string;
  department: string;
  location: string;
  summary: string;
  targetSkills: TargetSkill[];
}

export interface CandidateSkillClaim {
  skillId: string;
  matchType: Exclude<SkillMatchType, 'missing'>;
  confidence: number; // 0.0 to 1.0
  evidenceQuote: string;
  reasoning: string;
}

export interface Candidate {
  id: string;
  requisitionId: string;
  fullName: string;
  currentTitle: string;
  location: string;
  yearsExperience: number;
  archetype: CandidateArchetype;
  isSimulated?: boolean;
  summary: string;
  rawResumeText: string;
  skillClaims: CandidateSkillClaim[];
}

export interface MatchedSkillAudit {
  skill: TargetSkill;
  matchType: Exclude<SkillMatchType, 'missing'>;
  confidence: number;
  evidenceQuote: string;
  reasoning: string;
  earnedPoints: number;
  maxPoints: number;
}

export interface MissingSkillGap {
  skill: TargetSkill;
  maxPoints: number;
  interviewProbeQuestion: string;
}

export interface CandidateFitResult {
  candidate: Candidate;
  fitScore: number; // 0 to 100
  earnedPoints: number;
  maxPossiblePoints: number;
  essentialMatchedCount: number;
  essentialTotalCount: number;
  essentialCoveragePct: number;
  matchedSkills: MatchedSkillAudit[];
  skillGaps: MissingSkillGap[];
  auditFormula: string;
}

export type CandidateFilter = 'all' | 'non_traditional' | 'score_75_plus';

