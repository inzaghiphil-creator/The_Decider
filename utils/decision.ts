import { format } from "date-fns";

import { CounterfactualResult, DecisionDraft } from "@/constants/types";

function trimValue(value: string) {
  return value.trim();
}

export function sanitizeDraftForSave(draft: DecisionDraft): DecisionDraft {
  return {
    decisionPrompt: trimValue(draft.decisionPrompt),
    urgency: draft.urgency,
    facts: trimValue(draft.facts),
    assumptions: trimValue(draft.assumptions),
    feelings: trimValue(draft.feelings),
    worstRealisticOutcome: trimValue(draft.worstRealisticOutcome),
    canHandleWorstCase: draft.canHandleWorstCase,
    bestRealisticOutcome: trimValue(draft.bestRealisticOutcome),
    leaning: trimValue(draft.leaning),
    whyThisChoice: trimValue(draft.whyThisChoice),
    oppositeMostLikelyOutcome: trimValue(draft.oppositeMostLikelyOutcome),
    counterfactualResult: draft.counterfactualResult,
    finalDecision: trimValue(draft.finalDecision),
    reviewDueAt: trimValue(draft.reviewDueAt),
  };
}

export function isDecisionReady(draft: DecisionDraft) {
  return Boolean(
    draft.decisionPrompt.trim() &&
      draft.urgency &&
      draft.facts.trim() &&
      draft.assumptions.trim() &&
      draft.feelings.trim() &&
      draft.worstRealisticOutcome.trim() &&
      draft.canHandleWorstCase !== null &&
      draft.bestRealisticOutcome.trim() &&
      draft.leaning.trim() &&
      draft.whyThisChoice.trim() &&
      draft.oppositeMostLikelyOutcome.trim() &&
      draft.counterfactualResult &&
      draft.finalDecision.trim() &&
      draft.reviewDueAt.trim(),
  );
}

export function formatSavedAt(isoDate: string) {
  return format(new Date(isoDate), "MMM d, yyyy 'at' h:mm a");
}

export function getCounterfactualResultLabel(value: CounterfactualResult | null) {
  if (value === "no") {
    return "No, I'm still confident";
  }

  if (value === "not_sure") {
    return "Not sure";
  }

  if (value === "yes_reconsider") {
    return "Yes, I want to reconsider";
  }

  return "Not answered";
}

export function describeDecisionConfidence(summary: {
  optionATotal: number;
  optionBTotal: number;
  delta: number;
}) {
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

export function buildDecisionShareText(draft: DecisionDraft) {
  return [
    `The Decider: ${draft.decisionPrompt || "Untitled decision"}`,
    "",
    draft.urgency ? `How urgent is this? ${draft.urgency}` : null,
    draft.facts ? `What do you know for certain? ${draft.facts}` : null,
    draft.assumptions ? `What are you assuming? ${draft.assumptions}` : null,
    draft.feelings ? `What are you feeling about this? ${draft.feelings}` : null,
    draft.worstRealisticOutcome ? `What's the worst realistic outcome? ${draft.worstRealisticOutcome}` : null,
    draft.canHandleWorstCase !== null
      ? `Is that acceptable? ${draft.canHandleWorstCase ? "Yes, I can handle that." : "No, that is not acceptable."}`
      : null,
    draft.bestRealisticOutcome ? `What's the best realistic outcome? ${draft.bestRealisticOutcome}` : null,
    draft.leaning ? `What are you leaning towards? ${draft.leaning}` : null,
    draft.whyThisChoice ? `Why this choice? ${draft.whyThisChoice}` : null,
    draft.oppositeMostLikelyOutcome
      ? `If you chose the opposite, what's the most likely outcome? ${draft.oppositeMostLikelyOutcome}`
      : null,
    draft.counterfactualResult ? `Does this change your decision? ${getCounterfactualResultLabel(draft.counterfactualResult)}` : null,
    draft.finalDecision ? `What is your decision? ${draft.finalDecision}` : null,
    draft.reviewDueAt ? `When should you review this? ${draft.reviewDueAt}` : null,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");
}
