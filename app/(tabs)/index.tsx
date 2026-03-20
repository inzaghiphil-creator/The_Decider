import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, Share, StyleSheet, Text, TextInput, View } from "react-native";

import { CriterionCard } from "@/components/CriterionCard";
import { ResultCard } from "@/components/ResultCard";
import { ScreenShell } from "@/components/ScreenShell";
import { DECISION_LESSONS, EVIDENCE_HIERARCHY } from "@/constants/guidance";
import { DECISION_TEMPLATES } from "@/constants/templates";
import { APP_COLORS, APP_COPY, APP_METRICS } from "@/constants/theme";
import { buildDecisionShareText, calculateDecisionSummary, getReadyCriteriaCount, isDecisionReady } from "@/utils/decision";
import { useAppStore } from "@/store/useAppStore";

export default function DecideScreen() {
  const hydrated = useAppStore((state) => state.hydrated);
  const draft = useAppStore((state) => state.draft);
  const settings = useAppStore((state) => state.settings);
  const updateDraftField = useAppStore((state) => state.updateDraftField);
  const addCriterion = useAppStore((state) => state.addCriterion);
  const applyTemplate = useAppStore((state) => state.applyTemplate);
  const updateCriterion = useAppStore((state) => state.updateCriterion);
  const removeCriterion = useAppStore((state) => state.removeCriterion);
  const resetDraft = useAppStore((state) => state.resetDraft);
  const saveDraftToHistory = useAppStore((state) => state.saveDraftToHistory);

  const summary = calculateDecisionSummary(draft);
  const readyCriteria = getReadyCriteriaCount(draft);
  const canSave = isDecisionReady(draft);

  const handleReset = () => {
    if (settings.confirmReset) {
      Alert.alert("Start over?", "This clears the current draft but keeps saved history.", [
        { text: "Cancel", style: "cancel" },
        { text: "Start over", style: "destructive", onPress: resetDraft },
      ]);
      return;
    }

    resetDraft();
  };

  const handleSave = () => {
    if (!canSave) {
      Alert.alert("More detail needed", "Add a title, name both options, and complete at least one criterion.");
      return;
    }

    const winner = saveDraftToHistory();
    Alert.alert("Saved", `${winner} now lives in your decision history.`);
  };

  const handleShare = async () => {
    if (!canSave) {
      Alert.alert("Nothing to share yet", "Complete the decision basics and at least one criterion first.");
      return;
    }

    await Share.share({
      message: buildDecisionShareText(draft, summary),
      title: draft.title || "The Decider",
    });
  };

  return (
    <ScreenShell hydrated={hydrated}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.flex}
      >
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
          <View style={styles.hero}>
            <View style={styles.heroOrbPrimary} />
            <View style={styles.heroOrbSecondary} />
            <Text style={styles.eyebrow}>Weighted matrix MVP</Text>
            <Text style={styles.title}>Make the hard choice concrete.</Text>
            <Text style={styles.subtitle}>{APP_COPY.decideIntro}</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Think clearly first</Text>
            <Text style={styles.helperCopy}>A good decision starts by separating evidence from emotion.</Text>
            <View style={styles.guidanceBlock}>
              <Text style={styles.guidanceHeading}>Hierarchy of evidence</Text>
              {EVIDENCE_HIERARCHY.map((item, index) => (
                <Text key={item} style={styles.guidanceItem}>
                  {index + 1}. {item}
                </Text>
              ))}
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.rowBetween}>
              <View>
                <Text style={styles.sectionTitle}>Quick start</Text>
                <Text style={styles.sectionHint}>Load a starter decision and adjust it.</Text>
              </View>
            </View>
            <View style={styles.templateWrap}>
              {DECISION_TEMPLATES.map((template) => (
                <Pressable key={template.id} style={styles.templateChip} onPress={() => applyTemplate(template)}>
                  <Text style={styles.templateChipText}>{template.label}</Text>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Decision</Text>
            <TextInput
              placeholder="What are you deciding?"
              placeholderTextColor={APP_COLORS.muted}
              style={styles.input}
              value={draft.title}
              onChangeText={(value) => updateDraftField("title", value)}
            />
            <View style={styles.optionRow}>
              <View style={styles.optionColumn}>
                <Text style={styles.inputLabel}>Option A</Text>
                <TextInput
                  placeholder="Name the first option"
                  placeholderTextColor={APP_COLORS.muted}
                  style={styles.input}
                  value={draft.optionA}
                  onChangeText={(value) => updateDraftField("optionA", value)}
                />
              </View>
              <View style={styles.optionColumn}>
                <Text style={styles.inputLabel}>Option B</Text>
                <TextInput
                  placeholder="Name the second option"
                  placeholderTextColor={APP_COLORS.muted}
                  style={styles.input}
                  value={draft.optionB}
                  onChangeText={(value) => updateDraftField("optionB", value)}
                />
              </View>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Evidence check</Text>
            <Text style={styles.helperCopy}>Replace guesses with things you can point to.</Text>
            <Text style={styles.inputLabel}>What do you know for sure?</Text>
            <TextInput
              placeholder="Facts, numbers, dates, constraints, firsthand observations..."
              placeholderTextColor={APP_COLORS.muted}
              style={[styles.input, styles.textArea]}
              multiline
              textAlignVertical="top"
              value={draft.knownFacts}
              onChangeText={(value) => updateDraftField("knownFacts", value)}
            />
            <Text style={styles.inputLabel}>What are you assuming?</Text>
            <TextInput
              placeholder="List beliefs that still need testing or confirmation..."
              placeholderTextColor={APP_COLORS.muted}
              style={[styles.input, styles.textArea]}
              multiline
              textAlignVertical="top"
              value={draft.assumptions}
              onChangeText={(value) => updateDraftField("assumptions", value)}
            />
            <Text style={styles.inputLabel}>Which sources do you trust?</Text>
            <TextInput
              placeholder="Primary source, expert, official document, research, direct conversation..."
              placeholderTextColor={APP_COLORS.muted}
              style={[styles.input, styles.textArea]}
              multiline
              textAlignVertical="top"
              value={draft.trustedSources}
              onChangeText={(value) => updateDraftField("trustedSources", value)}
            />
          </View>

          <View style={styles.card}>
            <View style={styles.rowBetween}>
              <View>
                <Text style={styles.sectionTitle}>Criteria</Text>
                <Text style={styles.sectionHint}>{readyCriteria} ready to score</Text>
              </View>
              <Pressable style={styles.secondaryButton} onPress={addCriterion}>
                <Text style={styles.secondaryButtonText}>Add criterion</Text>
              </Pressable>
            </View>
            <Text style={styles.helperCopy}>Weights express importance. Scores express how well each option performs.</Text>
            <View style={styles.criteriaStack}>
              {draft.criteria.map((criterion, index) => (
                <CriterionCard
                  key={criterion.id}
                  criterion={criterion}
                  index={index}
                  optionA={draft.optionA || "Option A"}
                  optionB={draft.optionB || "Option B"}
                  canRemove={draft.criteria.length > 1}
                  onChange={(patch) => updateCriterion(criterion.id, patch)}
                  onRemove={() => removeCriterion(criterion.id)}
                />
              ))}
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Learning mindset</Text>
            <Text style={styles.helperCopy}>The goal is not to never be wrong. The goal is to learn well and make the next decision better.</Text>
            <TextInput
              placeholder="If this choice goes badly, what would you want to learn from it?"
              placeholderTextColor={APP_COLORS.muted}
              style={[styles.input, styles.textArea]}
              multiline
              textAlignVertical="top"
              value={draft.learningGoal}
              onChangeText={(value) => updateDraftField("learningGoal", value)}
            />
            <View style={styles.guidanceBlock}>
              {DECISION_LESSONS.map((item) => (
                <Text key={item} style={styles.guidanceItem}>
                  • {item}
                </Text>
              ))}
            </View>
          </View>

          <ResultCard summary={summary} optionA={draft.optionA || "Option A"} optionB={draft.optionB || "Option B"} />

          <View style={styles.actions}>
            <Pressable style={[styles.primaryButton, !canSave && styles.buttonDisabled]} onPress={handleSave}>
              <Text style={styles.primaryButtonText}>Save decision</Text>
            </Pressable>
            <Pressable style={styles.shareButton} onPress={handleShare}>
              <Text style={styles.shareButtonText}>Share result</Text>
            </Pressable>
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
    maxWidth: 280,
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
  sectionHint: {
    color: APP_COLORS.muted,
    fontSize: 13,
    marginTop: 2,
  },
  helperCopy: {
    color: APP_COLORS.muted,
    fontSize: 14,
    lineHeight: 21,
  },
  templateWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  guidanceBlock: {
    backgroundColor: APP_COLORS.canvas,
    borderRadius: 18,
    padding: 14,
    gap: 8,
    borderWidth: 1,
    borderColor: APP_COLORS.line,
  },
  guidanceHeading: {
    color: APP_COLORS.ink,
    fontSize: 15,
    fontWeight: "800",
  },
  guidanceItem: {
    color: APP_COLORS.inkSoft,
    fontSize: 14,
    lineHeight: 20,
  },
  templateChip: {
    backgroundColor: APP_COLORS.canvas,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: APP_COLORS.line,
  },
  templateChipText: {
    color: APP_COLORS.ink,
    fontWeight: "800",
    fontSize: 13,
  },
  inputLabel: {
    color: APP_COLORS.muted,
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 8,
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
    minHeight: 92,
  },
  optionRow: {
    flexDirection: "row",
    gap: 12,
  },
  optionColumn: {
    flex: 1,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  secondaryButton: {
    backgroundColor: APP_COLORS.ink,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  secondaryButtonText: {
    color: APP_COLORS.card,
    fontWeight: "800",
    fontSize: 13,
  },
  criteriaStack: {
    gap: 12,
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
