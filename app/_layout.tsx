import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { useAppStore } from "@/store/useAppStore";
import { APP_COLORS } from "@/constants/theme";

export default function RootLayout() {
  const hydrated = useAppStore((state) => state.hydrated);

  return (
    <>
      <StatusBar style="dark" backgroundColor={APP_COLORS.canvas} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: APP_COLORS.canvas,
          },
          animation: hydrated ? "default" : "none",
        }}
      />
    </>
  );
}
