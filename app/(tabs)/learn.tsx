import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { ScreenShell } from "@/components/ScreenShell";
import { LESSONS, PRO_VALUE_POINTS } from "@/constants/lessons";
import { APP_COLORS, APP_METRICS } from "@/constants/theme";
import { useAppStore } from "@/store/useAppStore";

export default function LearnScreen() {
  const hydrated = useAppStore((state) => state.hydrated);
  const hasPro = useAppStore((state) => state.hasPro);
  const completedLessonIds = useAppStore((state) => state.completedLessonIds);
  const completeLesson = useAppStore((state) => state.completeLesson);
  const unlockPro = useAppStore((state) => state.unlockPro);

  const handleLessonPress = (lessonId: string, locked: boolean) => {
    if (locked) {
      Alert.alert(
        "Unlock Pro",
        "Pro unlocks advanced exercises that strengthen your decision process before and after high-stakes choices.",
      );
      return;
    }

    completeLesson(lessonId);
    Alert.alert("Lesson completed", "Nice. The goal is a stronger process, not a perfect streak.");
  };

  return (
    <ScreenShell hydrated={hydrated}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Skill building</Text>
          <Text style={styles.title}>Learn</Text>
          <Text style={styles.subtitle}>
            Use the app to practice better decisions, not just make faster ones.
          </Text>
        </View>

        <View style={styles.proCard}>
          <Text style={styles.proEyebrow}>Pro tier</Text>
          <Text style={styles.proTitle}>
            {hasPro ? "Pro unlocked" : "Unlock advanced decision training"}
          </Text>
          <Text style={styles.proCopy}>
            Paid content should make the user better at evidence, assumptions, and learning from outcomes.
          </Text>
          {PRO_VALUE_POINTS.map((point) => (
            <Text key={point} style={styles.point}>
              - {point}
            </Text>
          ))}
          {!hasPro ? (
            <Pressable style={styles.proButton} onPress={unlockPro}>
              <Text style={styles.proButtonText}>Mock unlock Pro</Text>
            </Pressable>
          ) : (
            <View style={styles.proUnlockedPill}>
              <Text style={styles.proUnlockedText}>All advanced lessons available</Text>
            </View>
          )}
        </View>

        {LESSONS.map((lesson) => {
          const locked = lesson.tier === "pro" && !hasPro;
          const completed = completedLessonIds.includes(lesson.id);

          return (
            <Pressable
              key={lesson.id}
              style={[styles.lessonCard, locked && styles.lessonCardLocked]}
              onPress={() => handleLessonPress(lesson.id, locked)}
            >
              <View style={styles.lessonTopRow}>
                <View style={[styles.tierPill, lesson.tier === "pro" ? styles.proTierPill : styles.freeTierPill]}>
                  <Text style={[styles.tierText, lesson.tier === "pro" ? styles.proTierText : styles.freeTierText]}>
                    {lesson.tier.toUpperCase()}
                  </Text>
                </View>
                <Text style={styles.duration}>{lesson.duration}</Text>
              </View>
              <Text style={styles.lessonTitle}>{lesson.title}</Text>
              <Text style={styles.lessonSummary}>{lesson.summary}</Text>
              <Text style={styles.lessonObjective}>
                <Text style={styles.detailLabel}>Objective: </Text>
                {lesson.objective}
              </Text>
              {lesson.steps.map((step, index) => (
                <Text key={step} style={styles.lessonStep}>
                  {index + 1}. {step}
                </Text>
              ))}
              <Text style={styles.lessonPrompt}>
                <Text style={styles.detailLabel}>Reflection: </Text>
                {lesson.reflectionPrompt}
              </Text>
              <Text style={styles.lessonStatus}>
                {locked ? "Locked until Pro is unlocked" : completed ? "Completed" : "Tap to mark complete"}
              </Text>
            </Pressable>
          );
        })}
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
    color: APP_COLORS.teal,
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
  proCard: {
    backgroundColor: APP_COLORS.ink,
    borderRadius: 24,
    padding: 18,
    gap: 10,
  },
  proEyebrow: {
    color: APP_COLORS.sand,
    fontSize: 12,
    fontWeight: "900",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  proTitle: {
    color: APP_COLORS.card,
    fontSize: 24,
    fontWeight: "900",
  },
  proCopy: {
    color: APP_COLORS.cardSoft,
    fontSize: 14,
    lineHeight: 21,
  },
  point: {
    color: APP_COLORS.card,
    fontSize: 14,
    lineHeight: 20,
  },
  proButton: {
    marginTop: 6,
    backgroundColor: APP_COLORS.accent,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
  },
  proButtonText: {
    color: APP_COLORS.card,
    fontWeight: "900",
    fontSize: 14,
  },
  proUnlockedPill: {
    marginTop: 6,
    alignSelf: "flex-start",
    backgroundColor: APP_COLORS.teal,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  proUnlockedText: {
    color: APP_COLORS.card,
    fontWeight: "800",
    fontSize: 12,
  },
  lessonCard: {
    backgroundColor: APP_COLORS.card,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: APP_COLORS.line,
    padding: 18,
    gap: 10,
  },
  lessonCardLocked: {
    opacity: 0.72,
  },
  lessonTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  tierPill: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  freeTierPill: {
    backgroundColor: APP_COLORS.tealSoft,
  },
  proTierPill: {
    backgroundColor: APP_COLORS.goldSoft,
  },
  tierText: {
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 0.8,
  },
  freeTierText: {
    color: APP_COLORS.teal,
  },
  proTierText: {
    color: APP_COLORS.goldText,
  },
  duration: {
    color: APP_COLORS.muted,
    fontSize: 12,
    fontWeight: "700",
  },
  lessonTitle: {
    color: APP_COLORS.ink,
    fontSize: 22,
    fontWeight: "800",
  },
  lessonSummary: {
    color: APP_COLORS.inkSoft,
    fontSize: 14,
    lineHeight: 21,
  },
  lessonObjective: {
    color: APP_COLORS.inkSoft,
    fontSize: 14,
    lineHeight: 20,
  },
  lessonStep: {
    color: APP_COLORS.ink,
    fontSize: 14,
    lineHeight: 20,
  },
  lessonPrompt: {
    color: APP_COLORS.inkSoft,
    fontSize: 14,
    lineHeight: 20,
  },
  detailLabel: {
    color: APP_COLORS.ink,
    fontWeight: "800",
  },
  lessonStatus: {
    color: APP_COLORS.accent,
    fontSize: 13,
    fontWeight: "800",
    marginTop: 4,
  },
});
