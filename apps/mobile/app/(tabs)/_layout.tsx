/**
 * app/(tabs)/_layout.tsx
 *
 * 하단 탭 네비게이션. 모던 미니멀 탭바.
 * active: 프라이머리 컬러 아이콘 + subtle 배경 pill.
 * inactive: 뮤트 컬러.
 */

import { View, Text, StyleSheet } from 'react-native';
import { Tabs } from 'expo-router';
import { Colors } from '@/constants/colors';

function TabIcon({ emoji, focused }: { emoji: string; focused: boolean }) {
  return (
    <View style={styles.iconOuter}>
      <View style={[styles.iconWrap, focused && styles.iconWrapActive]}>
        <Text style={[styles.emoji, focused && styles.emojiActive]}>{emoji}</Text>
      </View>
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.surface,
          borderTopWidth: StyleSheet.hairlineWidth,
          borderTopColor: Colors.border,
          height: 72,
          paddingBottom: 10,
          paddingTop: 6,
          elevation: 0,
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textMuted,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
          marginTop: 2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarLabel: '홈',
          tabBarIcon: ({ focused }) => <TabIcon emoji="🏠" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="study"
        options={{
          tabBarLabel: '학습',
          tabBarIcon: ({ focused }) => <TabIcon emoji="📚" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="cards"
        options={{
          tabBarLabel: '카드',
          tabBarIcon: ({ focused }) => <TabIcon emoji="🃏" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="battle"
        options={{
          tabBarLabel: '배틀',
          tabBarIcon: ({ focused }) => <TabIcon emoji="⚔️" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarLabel: '프로필',
          tabBarIcon: ({ focused }) => <TabIcon emoji="👤" focused={focused} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconOuter: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 44,
    height: 32,
  },
  iconWrap: {
    width: 36,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapActive: {
    backgroundColor: `${Colors.primary}18`,
  },
  emoji: {
    fontSize: 18,
    opacity: 0.5,
  },
  emojiActive: {
    opacity: 1,
    fontSize: 20,
  },
});
