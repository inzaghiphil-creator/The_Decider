import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { Criterion } from "@/constants/types";
import { APP_COLORS } from "@/constants/theme";
import { StepperField } from "@/components/StepperField";

type CriterionCardProps = {
  criterion: Criterion;
  index: number;
  optionA: string;
  optionB: string;
  canRemove: boolean;
  onChange: (patch: Partial<Criterion>) => void;
  onRemove: () => void;
};

export function CriterionCard({
  criterion,
  index,
  optionA,
  optionB,
  canRemove,
  onChange,
  onRemove,
}: CriterionCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.rowBetween}>
        <Text style={styles.heading}>Criterion {index + 1}</Text>
        {canRemove ? (
          <Pressable onPress={onRemove} hitSlop={8}>
            <Text style={styles.removeText}>Remove</Text>
          </Pressable>
        ) : null}
      </View>

      <TextInput
        placeholder="Cost, confidence, excitement..."
        placeholderTextColor={APP_COLORS.muted}
        style={styles.input}
        value={criterion.label}
        onChangeText={(value) => onChange({ label: value })}
      />

      <StepperField
        label="Weight"
        value={criterion.weight}
        onChange={(value) => onChange({ weight: value })}
        min={1}
        max={5}
      />
      <StepperField
        label={`${optionA} score`}
        value={criterion.optionAScore}
        onChange={(value) => onChange({ optionAScore: value })}
        min={1}
        max={5}
      />
      <StepperField
        label={`${optionB} score`}
        value={criterion.optionBScore}
        onChange={(value) => onChange({ optionBScore: value })}
        min={1}
        max={5}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: APP_COLORS.canvas,
    borderRadius: 20,
    padding: 14,
    gap: 12,
    borderWidth: 1,
    borderColor: APP_COLORS.line,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heading: {
    color: APP_COLORS.ink,
    fontWeight: "800",
    fontSize: 16,
  },
  removeText: {
    color: APP_COLORS.rose,
    fontWeight: "800",
    fontSize: 13,
  },
  input: {
    borderWidth: 1,
    borderColor: APP_COLORS.line,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: APP_COLORS.card,
    fontSize: 15,
    color: APP_COLORS.ink,
  },
});
