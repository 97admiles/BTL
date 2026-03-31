/**
 * components/home/QuickStats.tsx
 *
 * 홈 화면 빠른 통계 패널.
 * 연속 학습일, 보유 카드 수, 배틀 승률을 각각의 미니 카드로 보여준다.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/colors';
import { Spacing, FontSize, FontWeight, BorderRadius } from '@/constants/design-tokens';

interface QuickStatsProps {
  consecutiveDays: number;
  totalCards: number;
  battleWinRate: number;
}

export function QuickStats({ consecutiveDays, totalCards, battleWinRate }: QuickStatsProps) {
  const stats = [
    { icon: '🔥', value: `${consecutiveDays}`, label: '연속 학습', color: Colors.accent },
    { icon: '🃏', value: `${totalCards}`, label: '보유 카드', color: Colors.secondary },
    { icon: '⚔️', value: `${battleWinRate}%`, label: '배틀 승률', color: Colors.primary },
  ];

  return (
    <View style={styles.row}>
      {stats.map((stat) => (
        <View
          key={stat.label}
          style={[styles.card, { backgroundColor: `${stat.color}08` }]}
        >
          <Text style={styles.icon}>{stat.icon}</Text>
          <Text style={[styles.value, { color: stat.color }]}>{stat.value}</Text>
          <Text style={styles.label}>{stat.label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  card: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.glassBorder as string,
    gap: Spacing.xs,
  },
  icon: {
    fontSize: 16,
  },
  value: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.black,
    fontVariant: ['tabular-nums'],
  },
  label: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.medium,
    color: Colors.textMuted,
  },
});
