import { Stack } from "expo-router";
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="game/index" options={{ headerShown: false }} />
        <Stack.Screen name="game/leaderboard" options={{ headerShown: false }} />
        <Stack.Screen name="game/achievements" options={{ headerShown: false }} />
        <Stack.Screen name="game/stats" options={{ headerShown: false }} />
      </Stack>
    </GestureHandlerRootView>
  );
}
