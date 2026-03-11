import { StyleSheet, Text, View } from "react-native";

import { DecisionSummary } from "@/constants/types";
import { APP_COLORS } from "@/constants/theme";
import { describeDecisionConfidence } from "@/utils/decision";

type ResultCardProps = {
  summary: DecisionSummary;
  optionA: string;
  optionB: string;
  compact?: boolean;
};

export function ResultCard({ summary, optionA, optionB, compact = false }: ResultCardProps) {
  const confidence = describeDecisionConfidence(summary);

  return (
    <View style={[styles.card, compact && styles.cardCompact]}>
      <View style={styles.topRow}>
        <Text style={styles.eyebrow}>Current result</Text>
        <Text style={styles.badge}>{confidence}</Text>
      </View>
      <Text style={styles.winner}>{summary.winnerLabel}</Text>
      <Text style={styles.copy}>
        {summary.delta === 0
          ? "Both options are tied right now."
          : `${summary.winnerLabel} leads by ${summary.delta.toFixed(1)} weighted points across ${summary.readyCriteria} criteria.`}
      </Text>

      <View style={styles.scoreRow}>
        <View style={styles.scoreBlock}>
          <Text style={styles.scoreLabel}>{optionA}</Text>
          <Text style={styles.scoreValue}>{summary.optionATotal.toFixed(1)}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.scoreBlock}>
          <Text style={styles.scoreLabel}>{optionB}</Text>
          <Text style={styles.scoreValue}>{summary.optionBTotal.toFixed(1)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: APP_COLORS.goldSoft,
    borderRadius: 24,
    padding: 18,
    gap: 8,
    borderWidth: 1,
    borderColor: APP_COLORS.goldLine,
  },
  cardCompact: {
    marginTop: -2,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  eyebrow: {
    color: APP_COLORS.goldText,
    textTransform: "uppercase",
    letterSpacing: 1,
    fontSize: 12,
    fontWeight: "900",
  },
  badge: {
    color: APP_COLORS.ink,
    backgroundColor: APP_COLORS.card,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 12,
    fontWeight: "900",
  },
  winner: {
    color: APP_COLORS.ink,
    fontSize: 26,
    fontWeight: "900",
  },
  copy: {
    color: APP_COLORS.inkSoft,
    fontSize: 14,
    lineHeight: 21,
  },
  scoreRow: {
    flexDirection: "row",
    alignItems: "stretch",
    marginTop: 6,
  },
  scoreBlock: {
    flex: 1,
    gap: 4,
  },
  scoreLabel: {
    color: APP_COLORS.muted,
    fontSize: 13,
    fontWeight: "700",
  },
  scoreValue: {
    color: APP_COLORS.ink,
    fontSize: 24,
    fontWeight: "900",
  },
  divider: {
    width: 1,
    backgroundColor: APP_COLORS.goldLine,
    marginHorizontal: 14,
  },
});
