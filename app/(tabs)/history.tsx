import { router } from "expo-router";
import { Alert, Pressable, ScrollView, Share, StyleSheet, Text, View } from "react-native";

import { ResultCard } from "@/components/ResultCard";
import { ScreenShell } from "@/components/ScreenShell";
import { APP_COLORS, APP_METRICS } from "@/constants/theme";
import { buildDecisionShareText, formatSavedAt } from "@/utils/decision";
import { useAppStore } from "@/store/useAppStore";

export default function HistoryScreen() {
  const hydrated = useAppStore((state) => state.hydrated);
  const history = useAppStore((state) => state.history);
  const loadDecisionIntoDraft = useAppStore((state) => state.loadDecisionIntoDraft);
  const duplicateDecisionToDraft = useAppStore((state) => state.duplicateDecisionToDraft);
  const deleteDecision = useAppStore((state) => state.deleteDecision);

  const confirmDelete = (id: string) => {
    Alert.alert("Delete decision?", "This removes the saved decision from local history.", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => deleteDecision(id) },
    ]);
  };

  const loadDraft = (id: string) => {
    loadDecisionIntoDraft(id);
    router.navigate("/");
  };

  const duplicateDraft = (id: string) => {
    duplicateDecisionToDraft(id);
    router.navigate("/");
  };

  const shareSavedDecision = async (id: string) => {
    const item = history.find((entry) => entry.id === id);
    if (!item) {
      return;
    }

    await Share.share({
      message: buildDecisionShareText(item, item.summary),
      title: item.title || "The Decider",
    });
  };

  return (
    <ScreenShell hydrated={hydrated}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Saved outcomes</Text>
          <Text style={styles.title}>History</Text>
          <Text style={styles.subtitle}>Reload a previous matrix, duplicate it into the editor, share it, or delete it.</Text>
        </View>

        {history.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No saved decisions yet</Text>
            <Text style={styles.emptyCopy}>When you save a draft from the Decide tab, it lands here with its scores and winner.</Text>
          </View>
        ) : (
          history.map((item) => (
            <View key={item.id} style={styles.entryCard}>
              <View style={styles.rowBetween}>
                <View style={styles.entryHeader}>
                  <Text style={styles.entryTitle}>{item.title}</Text>
                  <Text style={styles.entryMeta}>{formatSavedAt(item.savedAt)}</Text>
                </View>
                <View style={styles.winnerPill}>
                  <Text style={styles.winnerPillText}>{item.summary.winnerLabel}</Text>
                </View>
              </View>

              <ResultCard summary={item.summary} optionA={item.optionA} optionB={item.optionB} compact />

              {item.knownFacts ? (
                <Text style={styles.detailText}>
                  <Text style={styles.detailLabel}>Known facts: </Text>
                  {item.knownFacts}
                </Text>
              ) : null}
              {item.trustedSources ? (
                <Text style={styles.detailText}>
                  <Text style={styles.detailLabel}>Trusted sources: </Text>
                  {item.trustedSources}
                </Text>
              ) : null}
              {item.learningGoal ? (
                <Text style={styles.detailText}>
                  <Text style={styles.detailLabel}>Learning goal: </Text>
                  {item.learningGoal}
                </Text>
              ) : null}

              <View style={styles.actionRow}>
                <Pressable style={styles.actionButton} onPress={() => loadDraft(item.id)}>
                  <Text style={styles.actionButtonText}>Load draft</Text>
                </Pressable>
                <Pressable style={styles.actionButton} onPress={() => duplicateDraft(item.id)}>
                  <Text style={styles.actionButtonText}>Duplicate</Text>
                </Pressable>
                <Pressable style={styles.shareButton} onPress={() => shareSavedDecision(item.id)}>
                  <Text style={styles.shareButtonText}>Share</Text>
                </Pressable>
                <Pressable style={styles.deleteButton} onPress={() => confirmDelete(item.id)}>
                  <Text style={styles.deleteButtonText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: APP_METRICS.pagePadding,
    gap: 16,
    paddingBottom: 32,
  },
  header: {
    gap: 6,
  },
  eyebrow: {
    color: APP_COLORS.accent,
    fontSize: 13,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  title: {
    color: APP_COLORS.ink,
    fontSize: 30,
    fontWeight: "900",
  },
  subtitle: {
    color: APP_COLORS.muted,
    fontSize: 15,
    lineHeight: 22,
    maxWidth: 320,
  },
  emptyCard: {
    backgroundColor: APP_COLORS.card,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: APP_COLORS.line,
    padding: 20,
    gap: 8,
  },
  emptyTitle: {
    color: APP_COLORS.ink,
    fontSize: 20,
    fontWeight: "800",
  },
  emptyCopy: {
    color: APP_COLORS.muted,
    fontSize: 15,
    lineHeight: 22,
  },
  entryCard: {
    backgroundColor: APP_COLORS.card,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: APP_COLORS.line,
    padding: 18,
    gap: 14,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    alignItems: "center",
  },
  entryHeader: {
    flex: 1,
    gap: 4,
  },
  entryTitle: {
    color: APP_COLORS.ink,
    fontSize: 20,
    fontWeight: "800",
  },
  entryMeta: {
    color: APP_COLORS.muted,
    fontSize: 13,
  },
  detailText: {
    color: APP_COLORS.inkSoft,
    fontSize: 14,
    lineHeight: 20,
  },
  detailLabel: {
    color: APP_COLORS.ink,
    fontWeight: "800",
  },
  winnerPill: {
    backgroundColor: APP_COLORS.tealSoft,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  winnerPillText: {
    color: APP_COLORS.teal,
    fontSize: 12,
    fontWeight: "900",
  },
  actionRow: {
    flexDirection: "row",
    gap: 10,
    flexWrap: "wrap",
  },
  actionButton: {
    backgroundColor: APP_COLORS.canvas,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: APP_COLORS.line,
  },
  actionButtonText: {
    color: APP_COLORS.ink,
    fontWeight: "800",
    fontSize: 13,
  },
  shareButton: {
    backgroundColor: APP_COLORS.teal,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  shareButtonText: {
    color: APP_COLORS.card,
    fontWeight: "800",
    fontSize: 13,
  },
  deleteButton: {
    backgroundColor: APP_COLORS.roseSoft,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  deleteButtonText: {
    color: APP_COLORS.rose,
    fontWeight: "800",
    fontSize: 13,
  },
});
