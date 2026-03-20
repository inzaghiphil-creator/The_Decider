export type Criterion = {
  id: string;
  label: string;
  weight: number;
  optionAScore: number;
  optionBScore: number;
};

export type DecisionDraft = {
  title: string;
  optionA: string;
  optionB: string;
  knownFacts: string;
  assumptions: string;
  trustedSources: string;
  learningGoal: string;
  criteria: Criterion[];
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

export type SavedDecision = DecisionDraft & {
  id: string;
  savedAt: string;
  summary: DecisionSummary;
};

export type AppSettings = {
  defaultWeight: number;
  defaultScore: number;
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
