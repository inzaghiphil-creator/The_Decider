import { ActivityIndicator, SafeAreaView, StyleSheet, View } from "react-native";
import { PropsWithChildren } from "react";

import { APP_COLORS } from "@/constants/theme";

type ScreenShellProps = PropsWithChildren<{
  hydrated: boolean;
}>;

export function ScreenShell({ hydrated, children }: ScreenShellProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      {hydrated ? (
        children
      ) : (
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color={APP_COLORS.ink} />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: APP_COLORS.canvas,
  },
  loadingWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
