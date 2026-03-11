import { Lesson } from "@/constants/types";

export const LESSONS: Lesson[] = [
  {
    id: "facts-vs-feelings",
    title: "Facts vs feelings",
    tier: "free",
    duration: "5 min",
    summary: "Learn to separate emotional intensity from verifiable reality before making a choice.",
    objective: "Name what is true, what is feared, and what still needs checking.",
    steps: [
      "Write the decision in one neutral sentence.",
      "List only facts you can verify today.",
      "List feelings separately without pretending they are proof.",
      "Mark every unsupported belief as an assumption to test.",
    ],
    reflectionPrompt: "Which part of this decision feels urgent but is not yet supported by evidence?",
  },
  {
    id: "source-trust",
    title: "Trusted sources",
    tier: "free",
    duration: "6 min",
    summary: "Build the habit of preferring primary sources, records, and direct conversations over hearsay.",
    objective: "Improve source quality before committing to a choice.",
    steps: [
      "List the current sources influencing your decision.",
      "Rank them from direct evidence to rumor.",
      "Replace the weakest source with a stronger one.",
      "Note what would change if the strongest source proved false.",
    ],
    reflectionPrompt: "Which source are you trusting mainly because it sounds confident?",
  },
  {
    id: "assumption-audit",
    title: "Assumption audit",
    tier: "pro",
    duration: "10 min",
    summary: "Turn hidden assumptions into explicit tests so your process gets smarter over time.",
    objective: "Reduce avoidable mistakes by exposing untested beliefs.",
    steps: [
      "Write the top three assumptions under your decision.",
      "For each one, define what evidence would confirm or disprove it.",
      "Choose one assumption you can test within 24 hours.",
      "Delay commitment if a fast test could change the outcome.",
    ],
    reflectionPrompt: "Which assumption would hurt you most if it turned out false?",
  },
  {
    id: "pre-mortem",
    title: "Decision pre-mortem",
    tier: "pro",
    duration: "12 min",
    summary: "Imagine the decision failed and identify the most likely reasons before acting.",
    objective: "Improve judgment by anticipating predictable failure modes.",
    steps: [
      "Assume your chosen option failed six months from now.",
      "List the three most plausible causes.",
      "Mark which causes were visible in advance.",
      "Add protections or checkpoints before committing.",
    ],
    reflectionPrompt: "What warning sign are you currently tempted to ignore?",
  },
  {
    id: "post-decision-review",
    title: "Learning review",
    tier: "pro",
    duration: "8 min",
    summary: "Review outcomes without shame so even poor choices become useful data.",
    objective: "Judge the quality of the process separately from the quality of the outcome.",
    steps: [
      "Describe what happened without self-attack.",
      "List which facts were accurate and which assumptions failed.",
      "Name one process improvement for the next decision.",
      "Write the lesson you want to keep.",
    ],
    reflectionPrompt: "What did this result teach you that confidence alone would never have shown?",
  },
];

export const PRO_VALUE_POINTS = [
  "Advanced decision drills and guided exercises",
  "Structured assumption testing and pre-mortem practice",
  "Deeper post-decision learning prompts",
  "A stronger process that compounds over time",
] as const;
