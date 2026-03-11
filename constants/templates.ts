import { DecisionTemplate } from "@/constants/types";

export const DECISION_TEMPLATES: DecisionTemplate[] = [
  {
    id: "job-offer",
    label: "Job offer",
    title: "Should I take this new job?",
    optionA: "Stay where I am",
    optionB: "Take the offer",
    criteria: ["Compensation", "Growth", "Work-life balance", "Team fit"],
  },
  {
    id: "move-city",
    label: "Move city",
    title: "Should I move to a new city?",
    optionA: "Stay put",
    optionB: "Move",
    criteria: ["Cost of living", "Career upside", "Support system", "Adventure"],
  },
  {
    id: "big-purchase",
    label: "Big purchase",
    title: "Should I make this purchase now?",
    optionA: "Wait",
    optionB: "Buy now",
    criteria: ["Budget impact", "Long-term value", "Urgency", "Daily benefit"],
  },
];
