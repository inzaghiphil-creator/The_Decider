import { format } from "date-fns";

import { AppSettings, Criterion, DecisionDraft, DecisionSummary } from "@/constants/types";

function clampScore(value: number) {
  return Math.max(1, Math.min(5, value));
}

function createFallbackCriterion(settings: AppSettings): Criterion {
  return {
    id: "fallback",
    label: "Importance",
    weight: settings.defaultWeight,
    optionAScore: settings.defaultScore,
    optionBScore: settings.defaultScore,
  };
}

function normalizeCriterion(criterion: Criterion, settings: AppSettings): Criterion | null {
  if (!criterion.label.trim()) {
    return null;
  }

  return {
    ...criterion,
    label: criterion.label.trim(),
    weight: clampScore(criterion.weight || settings.defaultWeight),
    optionAScore: clampScore(criterion.optionAScore || settings.defaultScore),
    optionBScore: clampScore(criterion.optionBScore || settings.defaultScore),
  };
}

export function sanitizeDraftForSave(draft: DecisionDraft, settings: AppSettings): DecisionDraft {
  const criteria = draft.criteria
    .map((criterion) => normalizeCriterion(criterion, settings))
    .filter((criterion): criterion is Criterion => criterion !== null);

  return {
    title: draft.title.trim(),
    optionA: draft.optionA.trim(),
    optionB: draft.optionB.trim(),
    knownFacts: draft.knownFacts.trim(),
    assumptions: draft.assumptions.trim(),
    trustedSources: draft.trustedSources.trim(),
    learningGoal: draft.learningGoal.trim(),
    criteria: criteria.length > 0 ? criteria : [normalizeCriterion(createFallbackCriterion(settings), settings)!],
  };
}

export function getReadyCriteriaCount(draft: DecisionDraft) {
  return draft.criteria.filter((criterion) => criterion.label.trim().length > 0).length;
}

export function isDecisionReady(draft: DecisionDraft) {
  return Boolean(draft.title.trim() && draft.optionA.trim() && draft.optionB.trim() && getReadyCriteriaCount(draft) > 0);
}

export function calculateDecisionSummary(draft: DecisionDraft): DecisionSummary {
  const activeCriteria = draft.criteria.filter((criterion) => criterion.label.trim().length > 0);
  const optionATotal = activeCriteria.reduce((sum, criterion) => sum + criterion.weight * criterion.optionAScore, 0);
  const optionBTotal = activeCriteria.reduce((sum, criterion) => sum + criterion.weight * criterion.optionBScore, 0);
  const delta = Math.abs(optionATotal - optionBTotal);

  if (optionATotal === optionBTotal) {
    return {
      optionATotal,
      optionBTotal,
      delta,
      winner: "tie",
      winnerLabel: "It's a tie",
      readyCriteria: activeCriteria.length,
    };
  }

  const winner = optionATotal > optionBTotal ? "optionA" : "optionB";
  const winnerLabel = optionATotal > optionBTotal ? draft.optionA || "Option A" : draft.optionB || "Option B";

  return {
    optionATotal,
    optionBTotal,
    delta,
    winner,
    winnerLabel,
    readyCriteria: activeCriteria.length,
  };
}

export function formatSavedAt(isoDate: string) {
  return format(new Date(isoDate), "MMM d, yyyy 'at' h:mm a");
}

export function describeDecisionConfidence(summary: DecisionSummary) {
  const maxTotal = Math.max(summary.optionATotal, summary.optionBTotal, 1);
  const ratio = summary.delta / maxTotal;

  if (summary.delta === 0) {
    return "Dead even";
  }

  if (ratio < 0.12) {
    return "Very close";
  }

  if (ratio < 0.25) {
    return "Leaning";
  }

  return "Clear lead";
}

export function buildDecisionShareText(draft: DecisionDraft, summary: DecisionSummary) {
  const activeCriteria = draft.criteria.filter((criterion) => criterion.label.trim().length > 0);
  const criteriaLines = activeCriteria
    .map(
      (criterion) =>
        `- ${criterion.label}: ${draft.optionA} ${criterion.optionAScore}/5 vs ${draft.optionB} ${criterion.optionBScore}/5 (weight ${criterion.weight}/5)`,
    )
    .join("\n");

  return [
    `The Decider: ${draft.title || "Untitled decision"}`,
    "",
    draft.knownFacts ? `Known facts: ${draft.knownFacts}` : null,
    draft.assumptions ? `Assumptions to test: ${draft.assumptions}` : null,
    draft.trustedSources ? `Trusted sources: ${draft.trustedSources}` : null,
    draft.learningGoal ? `Learning mindset: ${draft.learningGoal}` : null,
    draft.knownFacts || draft.assumptions || draft.trustedSources || draft.learningGoal ? "" : null,
    `${draft.optionA}: ${summary.optionATotal.toFixed(1)}`,
    `${draft.optionB}: ${summary.optionBTotal.toFixed(1)}`,
    `Winner: ${summary.winnerLabel}`,
    `Confidence: ${describeDecisionConfidence(summary)}`,
    "",
    "Criteria",
    criteriaLines || "- No completed criteria yet",
  ]
    .filter((line): line is string => line !== null)
    .join("\n");
}
