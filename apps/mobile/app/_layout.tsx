/**
 * app/_layout.tsx
 *
 * 루트 레이아웃. SafeAreaProvider와 전역 배경색 설정.
 * TODO: 실제 서비스에서는 AuthProvider, ThemeProvider 등이 여기에 추가됨.
 */

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Colors } from '@/constants/colors';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" backgroundColor={Colors.background} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.background },
          headerTintColor: Colors.text,
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: Colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="study/session"
          options={{ title: '문제 풀이', headerBackTitle: '학습' }}
        />
        <Stack.Screen
          name="battle/arena"
          options={{ title: '배틀 아레나', headerBackTitle: '배틀' }}
        />
        <Stack.Screen
          name="review/index"
          options={{ title: '복습 큐', headerBackTitle: '돌아가기' }}
        />
      </Stack>
    </SafeAreaProvider>
  );
}
