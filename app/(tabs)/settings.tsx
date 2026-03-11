import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native";

import { ScreenShell } from "@/components/ScreenShell";
import { StepperField } from "@/components/StepperField";
import { APP_COLORS, APP_METRICS } from "@/constants/theme";
import { useAppStore } from "@/store/useAppStore";

export default function SettingsScreen() {
  const hydrated = useAppStore((state) => state.hydrated);
  const historyCount = useAppStore((state) => state.history.length);
  const draft = useAppStore((state) => state.draft);
  const settings = useAppStore((state) => state.settings);
  const hasPro = useAppStore((state) => state.hasPro);
  const updateSettings = useAppStore((state) => state.updateSettings);
  const clearHistory = useAppStore((state) => state.clearHistory);
  const unlockPro = useAppStore((state) => state.unlockPro);

  const confirmClearHistory = () => {
    Alert.alert("Clear history?", "This removes all locally saved decisions.", [
      { text: "Cancel", style: "cancel" },
      { text: "Clear", style: "destructive", onPress: clearHistory },
    ]);
  };

  return (
    <ScreenShell hydrated={hydrated}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Local-first MVP</Text>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>Tune product defaults and expose the monetization path clearly.</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Pro access</Text>
          <Text style={styles.helperText}>Pro should sell deeper training, not convenience fluff.</Text>
          <View style={styles.snapshotRow}>
            <Text style={styles.snapshotLabel}>Status</Text>
            <Text style={styles.snapshotValue}>{hasPro ? "Unlocked" : "Free plan"}</Text>
          </View>
          {!hasPro ? (
            <Pressable style={styles.proButton} onPress={unlockPro}>
              <Text style={styles.proButtonText}>Mock unlock Pro</Text>
            </Pressable>
          ) : null}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Defaults</Text>
          <StepperField
            label="Default weight"
            value={settings.defaultWeight}
            onChange={(value) => updateSettings({ defaultWeight: value })}
            min={1}
            max={5}
          />
          <StepperField
            label="Default score"
            value={settings.defaultScore}
            onChange={(value) => updateSettings({ defaultScore: value })}
            min={1}
            max={5}
          />
        </View>

        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={styles.switchCopy}>
              <Text style={styles.sectionTitle}>Reset confirmation</Text>
              <Text style={styles.helperText}>Ask before clearing the current draft.</Text>
            </View>
            <Switch
              value={settings.confirmReset}
              onValueChange={(value) => updateSettings({ confirmReset: value })}
              thumbColor={APP_COLORS.card}
              trackColor={{ false: APP_COLORS.line, true: APP_COLORS.ink }}
            />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Snapshot</Text>
          <View style={styles.snapshotRow}>
            <Text style={styles.snapshotLabel}>Saved decisions</Text>
            <Text style={styles.snapshotValue}>{historyCount}</Text>
          </View>
          <View style={styles.snapshotRow}>
            <Text style={styles.snapshotLabel}>Draft criteria</Text>
            <Text style={styles.snapshotValue}>{draft.criteria.length}</Text>
          </View>
          <Pressable style={styles.clearButton} onPress={confirmClearHistory}>
            <Text style={styles.clearButtonText}>Clear local history</Text>
          </Pressable>
        </View>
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
  card: {
    backgroundColor: APP_COLORS.card,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: APP_COLORS.line,
    padding: 18,
    gap: 14,
  },
  sectionTitle: {
    color: APP_COLORS.ink,
    fontSize: 20,
    fontWeight: "800",
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  switchCopy: {
    flex: 1,
    gap: 4,
  },
  helperText: {
    color: APP_COLORS.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  snapshotRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 4,
  },
  snapshotLabel: {
    color: APP_COLORS.muted,
    fontSize: 15,
  },
  snapshotValue: {
    color: APP_COLORS.ink,
    fontSize: 16,
    fontWeight: "900",
  },
  clearButton: {
    marginTop: 8,
    backgroundColor: APP_COLORS.roseSoft,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
  },
  clearButtonText: {
    color: APP_COLORS.rose,
    fontWeight: "900",
    fontSize: 14,
  },
  proButton: {
    backgroundColor: APP_COLORS.ink,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
  },
  proButtonText: {
    color: APP_COLORS.card,
    fontWeight: "900",
    fontSize: 14,
  },
});
