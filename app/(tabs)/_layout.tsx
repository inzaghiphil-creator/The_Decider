import { Ionicons } from "@expo/vector-icons";
import type { BottomTabNavigationOptions } from "@react-navigation/bottom-tabs";
import type { ParamListBase, RouteProp } from "@react-navigation/native";
import { Tabs } from "expo-router";

import { APP_COLORS } from "@/constants/theme";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({
        route,
      }: {
        route: RouteProp<ParamListBase, string>;
      }): BottomTabNavigationOptions => ({
        headerShown: false,
        tabBarActiveTintColor: APP_COLORS.ink,
        tabBarInactiveTintColor: APP_COLORS.muted,
        tabBarStyle: {
          backgroundColor: APP_COLORS.card,
          borderTopColor: APP_COLORS.line,
          height: 72,
          paddingTop: 8,
          paddingBottom: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "700",
        },
        tabBarIcon: ({
          color,
          size,
          focused,
        }: {
          color: string;
          size: number;
          focused: boolean;
        }) => {
          const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
            index: focused ? "sparkles" : "sparkles-outline",
            learn: focused ? "school" : "school-outline",
            history: focused ? "time" : "time-outline",
            settings: focused ? "options" : "options-outline",
          };

          return <Ionicons name={iconMap[route.name] ?? "ellipse"} size={size} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="index" options={{ title: "Decide" }} />
      <Tabs.Screen name="learn" options={{ title: "Learn" }} />
      <Tabs.Screen name="history" options={{ title: "History" }} />
      <Tabs.Screen name="settings" options={{ title: "Settings" }} />
    </Tabs>
  );
}
