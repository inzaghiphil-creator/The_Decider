import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { ScreenShell } from "@/components/ScreenShell";
import { APP_COLORS, APP_COPY, APP_METRICS } from "@/constants/theme";
import { CounterfactualResult, DecisionDraft, UrgencyLevel } from "@/constants/types";
import { useAppStore } from "@/store/useAppStore";
import { buildDecisionShareText, getCounterfactualResultLabel, isDecisionReady } from "@/utils/decision";

type FlowStep =
  | "decisionPrompt"
  | "urgency"
  | "facts"
  | "assumptions"
  | "feelings"
  | "worstRealisticOutcome"
  | "bestRealisticOutcome"
  | "leaning"
  | "whyThisChoice"
  | "oppositeMostLikelyOutcome"
  | "counterfactualResult"
  | "review"
  | "finalDecision"
  | "reviewDueAt";

const ORDERED_STEPS: FlowStep[] = [
  "decisionPrompt",
  "urgency",
  "facts",
  "assumptions",
  "feelings",
  "worstRealisticOutcome",
  "bestRealisticOutcome",
  "leaning",
  "whyThisChoice",
  "oppositeMostLikelyOutcome",
  "counterfactualResult",
  "finalDecision",
  "reviewDueAt",
];

const URGENCY_OPTIONS: { label: string; value: UrgencyLevel }[] = [
  { label: "Low", value: "low" },
  { label: "Medium", value: "medium" },
  { label: "High", value: "high" },
  { label: "Urgent", value: "urgent" },
];

const COUNTERFACTUAL_OPTIONS: { label: string; value: CounterfactualResult }[] = [
  { label: "No, I'm still confident", value: "no" },
  { label: "Not sure", value: "not_sure" },
  { label: "Yes, I want to reconsider", value: "yes_reconsider" },
];

function getStepPosition(step: FlowStep) {
  return ORDERED_STEPS.indexOf(step) + 1;
}

function getNextStep(step: FlowStep, draft: DecisionDraft): FlowStep | null {
  if (step === "counterfactualResult") {
    if (draft.counterfactualResult === "no") {
      return "finalDecision";
    }

    if (draft.counterfactualResult === "not_sure") {
      return "review";
    }

    if (draft.counterfactualResult === "yes_reconsider") {
      return "leaning";
    }
  }

  if (step === "review") {
    return "finalDecision";
  }

  const currentIndex = ORDERED_STEPS.indexOf(step);
  if (currentIndex === -1 || currentIndex === ORDERED_STEPS.length - 1) {
    return null;
  }

  return ORDERED_STEPS[currentIndex + 1];
}

function getPreviousStep(step: FlowStep, draft: DecisionDraft): FlowStep | null {
  if (step === "review") {
    return "counterfactualResult";
  }

  if (step === "finalDecision" && draft.counterfactualResult === "not_sure") {
    return "review";
  }

  const currentIndex = ORDERED_STEPS.indexOf(step);
  if (currentIndex <= 0) {
    return null;
  }

  return ORDERED_STEPS[currentIndex - 1];
}

function isStepComplete(step: FlowStep, draft: DecisionDraft) {
  switch (step) {
    case "decisionPrompt":
      return Boolean(draft.decisionPrompt.trim());
    case "urgency":
      return draft.urgency !== null;
    case "facts":
      return Boolean(draft.facts.trim());
    case "assumptions":
      return Boolean(draft.assumptions.trim());
    case "feelings":
      return Boolean(draft.feelings.trim());
    case "worstRealisticOutcome":
      return Boolean(draft.worstRealisticOutcome.trim() && draft.canHandleWorstCase !== null);
    case "bestRealisticOutcome":
      return Boolean(draft.bestRealisticOutcome.trim());
    case "leaning":
      return Boolean(draft.leaning.trim());
    case "whyThisChoice":
      return Boolean(draft.whyThisChoice.trim());
    case "oppositeMostLikelyOutcome":
      return Boolean(draft.oppositeMostLikelyOutcome.trim());
    case "counterfactualResult":
      return draft.counterfactualResult !== null;
    case "review":
      return true;
    case "finalDecision":
      return Boolean(draft.finalDecision.trim());
    case "reviewDueAt":
      return Boolean(draft.reviewDueAt.trim());
  }
}

export default function DecideScreen() {
  const hydrated = useAppStore((state) => state.hydrated);
  const draft = useAppStore((state) => state.draft);
  const settings = useAppStore((state) => state.settings);
  const updateDraftField = useAppStore((state) => state.updateDraftField);
  const resetDraft = useAppStore((state) => state.resetDraft);
  const saveDraftToHistory = useAppStore((state) => state.saveDraftToHistory);
  const [currentStep, setCurrentStep] = useState<FlowStep>("decisionPrompt");

  const canSave = isDecisionReady(draft);
  const previousStep = getPreviousStep(currentStep, draft);
  const nextStep = getNextStep(currentStep, draft);

  const handleReset = () => {
    const performReset = () => {
      resetDraft();
      setCurrentStep("decisionPrompt");
    };

    if (settings.confirmReset) {
      Alert.alert("Start over?", "This clears the current draft but keeps saved history.", [
        { text: "Cancel", style: "cancel" },
        { text: "Start over", style: "destructive", onPress: performReset },
      ]);
      return;
    }

    performReset();
  };

  const handleSave = () => {
    if (!canSave) {
      Alert.alert("More detail needed", "Complete the full decision flow before saving.");
      return;
    }

    const finalDecision = saveDraftToHistory();
    setCurrentStep("decisionPrompt");
    Alert.alert("Saved", `${finalDecision} is now in your decision history.`);
  };

  const handleShare = async () => {
    if (!canSave) {
      Alert.alert("Nothing to share yet", "Complete the full decision flow before sharing.");
      return;
    }

    await Share.share({
      message: buildDecisionShareText(draft),
      title: draft.decisionPrompt || "The Decider",
    });
  };

  const handleNext = () => {
    if (!isStepComplete(currentStep, draft)) {
      Alert.alert("Keep going", "Finish this step before moving on.");
      return;
    }

    if (nextStep) {
      setCurrentStep(nextStep);
    }
  };

  const renderTextStep = (
    title: string,
    helperText: string,
    field: keyof DecisionDraft,
    placeholder: string,
    multiline = true,
  ) => (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.helperCopy}>{helperText}</Text>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={APP_COLORS.muted}
        style={[styles.input, multiline && styles.textArea]}
        multiline={multiline}
        textAlignVertical={multiline ? "top" : "center"}
        value={String(draft[field] ?? "")}
        onChangeText={(value) => updateDraftField(field, value as never)}
      />
    </View>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case "decisionPrompt":
        return renderTextStep(
          "What decision are you making?",
          "Name the decision as clearly and plainly as you can.",
          "decisionPrompt",
          "Example: Should I take the summer job?",
        );
      case "urgency":
        return (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>How urgent is this?</Text>
            <Text style={styles.helperCopy}>Urgent decisions still need care, but the flow should stay brief.</Text>
            <View style={styles.choiceWrap}>
              {URGENCY_OPTIONS.map((option) => (
                <Pressable
                  key={option.value}
                  style={[styles.choiceChip, draft.urgency === option.value && styles.choiceChipActive]}
                  onPress={() => updateDraftField("urgency", option.value)}
                >
                  <Text style={[styles.choiceChipText, draft.urgency === option.value && styles.choiceChipTextActive]}>
                    {option.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        );
      case "facts":
        return renderTextStep(
          "What do you know for certain?",
          "Separate evidence from guesses. Keep this concrete.",
          "facts",
          "Facts, dates, constraints, observations, or evidence you can stand behind...",
        );
      case "assumptions":
        return renderTextStep(
          "What are you assuming?",
          "Name the parts of your thinking that still need testing.",
          "assumptions",
          "What are you taking for granted right now?",
        );
      case "feelings":
        return renderTextStep(
          "What are you feeling about this?",
          "Feelings matter. The goal is to notice them without confusing them with evidence.",
          "feelings",
          "What emotions are shaping this decision?",
        );
      case "worstRealisticOutcome":
        return (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>What's the worst realistic outcome?</Text>
            <Text style={styles.helperCopy}>Stay realistic. This is about probable downside, not catastrophe fantasy.</Text>
            <TextInput
              placeholder="What could realistically go wrong?"
              placeholderTextColor={APP_COLORS.muted}
              style={[styles.input, styles.textArea]}
              multiline
              textAlignVertical="top"
              value={draft.worstRealisticOutcome}
              onChangeText={(value) => updateDraftField("worstRealisticOutcome", value)}
            />
            <Text style={styles.inputLabel}>Is that acceptable?</Text>
            <View style={styles.choiceWrap}>
              <Pressable
                style={[styles.choiceChip, draft.canHandleWorstCase === true && styles.choiceChipActive]}
                onPress={() => updateDraftField("canHandleWorstCase", true)}
              >
                <Text
                  style={[styles.choiceChipText, draft.canHandleWorstCase === true && styles.choiceChipTextActive]}
                >
                  Yes, I can handle that
                </Text>
              </Pressable>
              <Pressable
                style={[styles.choiceChip, draft.canHandleWorstCase === false && styles.choiceChipActive]}
                onPress={() => updateDraftField("canHandleWorstCase", false)}
              >
                <Text
                  style={[styles.choiceChipText, draft.canHandleWorstCase === false && styles.choiceChipTextActive]}
                >
                  No, that feels too costly
                </Text>
              </Pressable>
            </View>
          </View>
        );
      case "bestRealisticOutcome":
        return renderTextStep(
          "What's the best realistic outcome?",
          "Stay grounded here too. What is the best believable upside?",
          "bestRealisticOutcome",
          "If this goes well, what is the most realistic good outcome?",
        );
      case "leaning":
        return renderTextStep(
          "What are you leaning towards?",
          "Say where your current thinking is pointing before you lock it in.",
          "leaning",
          "What are you leaning towards right now?",
        );
      case "whyThisChoice":
        return renderTextStep(
          "Why this choice?",
          "State the reasoning in plain language. This is the pre-commit rationale.",
          "whyThisChoice",
          "Why does this choice currently seem right?",
        );
      case "oppositeMostLikelyOutcome":
        return renderTextStep(
          "If you chose the opposite, what's the most likely outcome?",
          "This helps you catch what you might be missing.",
          "oppositeMostLikelyOutcome",
          "If you chose the opposite, what is the most likely outcome?",
        );
      case "counterfactualResult":
        return (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Does this change your decision?</Text>
            <Text style={styles.helperCopy}>Choose the response that best matches your current thinking.</Text>
            <View style={styles.choiceStack}>
              {COUNTERFACTUAL_OPTIONS.map((option) => (
                <Pressable
                  key={option.value}
                  style={[styles.choiceCard, draft.counterfactualResult === option.value && styles.choiceCardActive]}
                  onPress={() => {
                    updateDraftField("counterfactualResult", option.value);
                    const next = getNextStep("counterfactualResult", { ...draft, counterfactualResult: option.value });
                    if (next) {
                      setCurrentStep(next);
                    }
                  }}
                >
                  <Text
                    style={[styles.choiceCardText, draft.counterfactualResult === option.value && styles.choiceCardTextActive]}
                  >
                    {option.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        );
      case "review":
        return (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Pause and review</Text>
            <Text style={styles.helperCopy}>
              You marked this as not sure. Review the thinking below before you commit.
            </Text>
            <View style={styles.reviewBlock}>
              <Text style={styles.reviewItem}>
                <Text style={styles.detailLabel}>What decision are you making? </Text>
                {draft.decisionPrompt}
              </Text>
              <Text style={styles.reviewItem}>
                <Text style={styles.detailLabel}>What are you feeling about this? </Text>
                {draft.feelings}
              </Text>
              <Text style={styles.reviewItem}>
                <Text style={styles.detailLabel}>What's the worst realistic outcome? </Text>
                {draft.worstRealisticOutcome}
              </Text>
              <Text style={styles.reviewItem}>
                <Text style={styles.detailLabel}>What's the best realistic outcome? </Text>
                {draft.bestRealisticOutcome}
              </Text>
              <Text style={styles.reviewItem}>
                <Text style={styles.detailLabel}>What are you leaning towards? </Text>
                {draft.leaning}
              </Text>
              <Text style={styles.reviewItem}>
                <Text style={styles.detailLabel}>If you chose the opposite, what's the most likely outcome? </Text>
                {draft.oppositeMostLikelyOutcome}
              </Text>
            </View>
            <View style={styles.actions}>
              <Pressable style={styles.secondaryButton} onPress={() => setCurrentStep("leaning")}>
                <Text style={styles.secondaryButtonText}>Return to review</Text>
              </Pressable>
              <Pressable style={styles.primaryButton} onPress={() => setCurrentStep("finalDecision")}>
                <Text style={styles.primaryButtonText}>Continue when ready</Text>
              </Pressable>
            </View>
          </View>
        );
      case "finalDecision":
        return renderTextStep(
          "What is your decision?",
          `Counterfactual result: ${getCounterfactualResultLabel(draft.counterfactualResult)}`,
          "finalDecision",
          "State your final decision clearly.",
        );
      case "reviewDueAt":
        return renderTextStep(
          "When should you review this?",
          "Set a realistic moment to revisit the outcome and learn from what happened.",
          "reviewDueAt",
          "Example: Next Friday evening or 2026-03-28",
          false,
        );
    }
  };

  return (
    <ScreenShell hydrated={hydrated}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.flex}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
          <View style={styles.hero}>
            <View style={styles.heroOrbPrimary} />
            <View style={styles.heroOrbSecondary} />
            <Text style={styles.eyebrow}>Decision Flow v1.1</Text>
            <Text style={styles.title}>Pause before you commit.</Text>
            <Text style={styles.subtitle}>{APP_COPY.decideIntro}</Text>
          </View>

          <View style={styles.progressCard}>
            <Text style={styles.progressLabel}>
              {currentStep === "review" ? "Review before commit" : `Step ${getStepPosition(currentStep)} of ${ORDERED_STEPS.length}`}
            </Text>
            <Text style={styles.progressTitle}>
              {currentStep === "review" ? "Decision review" : ORDERED_STEPS[getStepPosition(currentStep) - 1]}
            </Text>
          </View>

          {renderCurrentStep()}

          <View style={styles.actions}>
            {previousStep ? (
              <Pressable style={styles.secondaryButton} onPress={() => setCurrentStep(previousStep)}>
                <Text style={styles.secondaryButtonText}>Back</Text>
              </Pressable>
            ) : null}

            {currentStep !== "counterfactualResult" && currentStep !== "review" && currentStep !== "reviewDueAt" ? (
              <Pressable
                style={[styles.primaryButton, !isStepComplete(currentStep, draft) && styles.buttonDisabled]}
                onPress={handleNext}
              >
                <Text style={styles.primaryButtonText}>Next</Text>
              </Pressable>
            ) : null}

            {currentStep === "reviewDueAt" ? (
              <>
                <Pressable style={[styles.primaryButton, !canSave && styles.buttonDisabled]} onPress={handleSave}>
                  <Text style={styles.primaryButtonText}>Save decision</Text>
                </Pressable>
                <Pressable style={styles.shareButton} onPress={handleShare}>
                  <Text style={styles.shareButtonText}>Share draft</Text>
                </Pressable>
              </>
            ) : null}

            <Pressable style={styles.ghostButton} onPress={handleReset}>
              <Text style={styles.ghostButtonText}>Start over</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    padding: APP_METRICS.pagePadding,
    gap: 18,
    paddingBottom: 36,
  },
  hero: {
    backgroundColor: APP_COLORS.ink,
    borderRadius: 28,
    overflow: "hidden",
    padding: 24,
    gap: 8,
  },
  heroOrbPrimary: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 999,
    backgroundColor: APP_COLORS.accent,
    top: -64,
    right: -40,
    opacity: 0.88,
  },
  heroOrbSecondary: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 999,
    backgroundColor: APP_COLORS.teal,
    bottom: -28,
    left: -18,
    opacity: 0.7,
  },
  eyebrow: {
    color: APP_COLORS.sand,
    fontSize: 13,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1.1,
  },
  title: {
    color: APP_COLORS.card,
    fontSize: 31,
    lineHeight: 35,
    fontWeight: "900",
    maxWidth: 260,
  },
  subtitle: {
    color: APP_COLORS.cardSoft,
    fontSize: 15,
    lineHeight: 22,
    maxWidth: 300,
  },
  progressCard: {
    backgroundColor: APP_COLORS.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: APP_COLORS.line,
    padding: 16,
    gap: 4,
  },
  progressLabel: {
    color: APP_COLORS.accent,
    fontSize: 12,
    fontWeight: "900",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  progressTitle: {
    color: APP_COLORS.ink,
    fontSize: 18,
    fontWeight: "800",
  },
  card: {
    backgroundColor: APP_COLORS.card,
    borderRadius: 24,
    padding: 18,
    gap: 14,
    borderWidth: 1,
    borderColor: APP_COLORS.line,
  },
  sectionTitle: {
    color: APP_COLORS.ink,
    fontSize: 21,
    fontWeight: "800",
  },
  helperCopy: {
    color: APP_COLORS.muted,
    fontSize: 14,
    lineHeight: 21,
  },
  inputLabel: {
    color: APP_COLORS.muted,
    fontSize: 13,
    fontWeight: "700",
  },
  input: {
    borderWidth: 1,
    borderColor: APP_COLORS.line,
    backgroundColor: APP_COLORS.canvas,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 16,
    color: APP_COLORS.ink,
  },
  textArea: {
    minHeight: 120,
  },
  choiceWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  choiceChip: {
    backgroundColor: APP_COLORS.canvas,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: APP_COLORS.line,
  },
  choiceChipActive: {
    backgroundColor: APP_COLORS.ink,
    borderColor: APP_COLORS.ink,
  },
  choiceChipText: {
    color: APP_COLORS.ink,
    fontWeight: "800",
    fontSize: 13,
  },
  choiceChipTextActive: {
    color: APP_COLORS.card,
  },
  choiceStack: {
    gap: 10,
  },
  choiceCard: {
    backgroundColor: APP_COLORS.canvas,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: APP_COLORS.line,
  },
  choiceCardActive: {
    backgroundColor: APP_COLORS.ink,
    borderColor: APP_COLORS.ink,
  },
  choiceCardText: {
    color: APP_COLORS.ink,
    fontWeight: "800",
    fontSize: 14,
  },
  choiceCardTextActive: {
    color: APP_COLORS.card,
  },
  reviewBlock: {
    backgroundColor: APP_COLORS.canvas,
    borderRadius: 18,
    padding: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: APP_COLORS.line,
  },
  reviewItem: {
    color: APP_COLORS.inkSoft,
    fontSize: 14,
    lineHeight: 21,
  },
  detailLabel: {
    color: APP_COLORS.ink,
    fontWeight: "800",
  },
  actions: {
    gap: 10,
  },
  primaryButton: {
    backgroundColor: APP_COLORS.accent,
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: "center",
  },
  primaryButtonText: {
    color: APP_COLORS.card,
    fontSize: 16,
    fontWeight: "900",
  },
  secondaryButton: {
    backgroundColor: APP_COLORS.ink,
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: APP_COLORS.card,
    fontSize: 16,
    fontWeight: "900",
  },
  shareButton: {
    backgroundColor: APP_COLORS.teal,
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: "center",
  },
  shareButtonText: {
    color: APP_COLORS.card,
    fontSize: 16,
    fontWeight: "900",
  },
  buttonDisabled: {
    opacity: 0.45,
  },
  ghostButton: {
    alignItems: "center",
    paddingVertical: 10,
  },
  ghostButtonText: {
    color: APP_COLORS.muted,
    fontWeight: "800",
    fontSize: 14,
  },
});
