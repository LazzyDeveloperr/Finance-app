import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#080C14' } }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="spending-analytics" options={{ presentation: 'card', animation: 'slide_from_right' }} />
        <Stack.Screen name="transfer" options={{ presentation: 'card', animation: 'slide_from_right' }} />
        <Stack.Screen name="add-money" options={{ presentation: 'card', animation: 'slide_from_right' }} />
        <Stack.Screen name="budget" options={{ presentation: 'card', animation: 'slide_from_right' }} />
        <Stack.Screen name="watchlist" options={{ presentation: 'card', animation: 'slide_from_right' }} />
        <Stack.Screen name="stock/[symbol]" options={{ presentation: 'card', animation: 'slide_from_right' }} />
      </Stack>
    </>
  );
}
