export type Criterion = {
  id: string;
  label: string;
  weight: number;
  optionAScore: number;
  optionBScore: number;
};

export type DecisionTemplate = {
  id: string;
  label: string;
  title: string;
  optionA: string;
  optionB: string;
  criteria: string[];
};

export type DecisionSummary = {
  optionATotal: number;
  optionBTotal: number;
  delta: number;
  winner: "optionA" | "optionB" | "tie";
  winnerLabel: string;
  readyCriteria: number;
};

export type UrgencyLevel = "low" | "medium" | "high" | "urgent";

export type CounterfactualResult = "no" | "not_sure" | "yes_reconsider";

export type DecisionDraft = {
  decisionPrompt: string;
  urgency: UrgencyLevel | null;
  facts: string;
  assumptions: string;
  feelings: string;
  worstRealisticOutcome: string;
  canHandleWorstCase: boolean | null;
  bestRealisticOutcome: string;
  leaning: string;
  whyThisChoice: string;
  oppositeMostLikelyOutcome: string;
  counterfactualResult: CounterfactualResult | null;
  finalDecision: string;
  reviewDueAt: string;
};

export type SavedDecision = DecisionDraft & {
  id: string;
  createdAt: string;
  updatedAt: string;
};

export type AppSettings = {
  confirmReset: boolean;
};

export type LessonTier = "free" | "pro";

export type Lesson = {
  id: string;
  title: string;
  tier: LessonTier;
  duration: string;
  summary: string;
  objective: string;
  steps: string[];
  reflectionPrompt: string;
};
