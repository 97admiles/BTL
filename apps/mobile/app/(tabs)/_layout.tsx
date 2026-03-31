/**
 * app/(tabs)/_layout.tsx
 *
 * 하단 탭 네비게이션 레이아웃.
 * 탭 5개: 홈 / 학습 / 카드 / 배틀 / 프로필
 */

import { Text } from 'react-native';
import { Tabs } from 'expo-router';
import { Colors } from '@/constants/colors';

function TabIcon({ emoji, color }: { emoji: string; color: string }) {
  return (
    <Text style={{ fontSize: 20, opacity: color === Colors.primary ? 1 : 0.6 }}>
      {emoji}
    </Text>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: Colors.surface,
          borderTopColor: Colors.border,
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textMuted,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
        },
        headerStyle: { backgroundColor: Colors.background },
        headerTintColor: Colors.text,
        headerTitleStyle: { fontWeight: '700', fontSize: 18 },
        headerShadowVisible: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'BattleLearn',
          tabBarLabel: '홈',
          tabBarIcon: ({ color }) => <TabIcon emoji="🏠" color={color} />,
        }}
      />
      <Tabs.Screen
        name="study"
        options={{
          title: '학습',
          tabBarLabel: '학습',
          tabBarIcon: ({ color }) => <TabIcon emoji="📚" color={color} />,
        }}
      />
      <Tabs.Screen
        name="cards"
        options={{
          title: '스킬카드',
          tabBarLabel: '카드',
          tabBarIcon: ({ color }) => <TabIcon emoji="🃏" color={color} />,
        }}
      />
      <Tabs.Screen
        name="battle"
        options={{
          title: '배틀',
          tabBarLabel: '배틀',
          tabBarIcon: ({ color }) => <TabIcon emoji="⚔️" color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: '프로필',
          tabBarLabel: '프로필',
          tabBarIcon: ({ color }) => <TabIcon emoji="👤" color={color} />,
        }}
      />
    </Tabs>
  );
}
