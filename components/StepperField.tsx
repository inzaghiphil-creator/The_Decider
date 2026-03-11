import { Pressable, StyleSheet, Text, View } from "react-native";

import { APP_COLORS } from "@/constants/theme";

type StepperFieldProps = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
};

export function StepperField({ label, value, onChange, min, max }: StepperFieldProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.controls}>
        <Pressable style={[styles.button, value <= min && styles.buttonDisabled]} onPress={() => onChange(Math.max(min, value - 1))}>
          <Text style={styles.buttonText}>-</Text>
        </Pressable>
        <View style={styles.valuePill}>
          <Text style={styles.valueText}>{value}</Text>
        </View>
        <Pressable style={[styles.button, value >= max && styles.buttonDisabled]} onPress={() => onChange(Math.min(max, value + 1))}>
          <Text style={styles.buttonText}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  label: {
    flex: 1,
    color: APP_COLORS.ink,
    fontSize: 15,
    fontWeight: "700",
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  button: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: APP_COLORS.ink,
  },
  buttonDisabled: {
    opacity: 0.35,
  },
  buttonText: {
    color: APP_COLORS.card,
    fontSize: 18,
    fontWeight: "900",
    lineHeight: 18,
  },
  valuePill: {
    minWidth: 44,
    paddingHorizontal: 10,
    height: 34,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: APP_COLORS.card,
    borderWidth: 1,
    borderColor: APP_COLORS.line,
  },
  valueText: {
    color: APP_COLORS.ink,
    fontWeight: "900",
    fontSize: 15,
  },
});
