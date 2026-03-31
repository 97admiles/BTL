/**
 * components/home/QuickStats.tsx
 *
 * 홈 화면 빠른 통계 패널.
 * 연속 학습일, 보유 카드 수, 배틀 승률을 보여준다.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/colors';

interface StatItemProps {
  icon: string;
  label: string;
  value: string;
  color?: string;
}

function StatItem({ icon, label, value, color = Colors.text }: StatItemProps) {
  return (
    <View style={styles.statItem}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

interface QuickStatsProps {
  consecutiveDays: number;
  totalCards: number;
  battleWinRate: number;
}

export function QuickStats({ consecutiveDays, totalCards, battleWinRate }: QuickStatsProps) {
  return (
    <View style={styles.container}>
      <StatItem
        icon="🔥"
        label="연속 학습"
        value={`${consecutiveDays}일`}
        color={Colors.accent}
      />
      <View style={styles.divider} />
      <StatItem
        icon="🃏"
        label="보유 카드"
        value={`${totalCards}장`}
        color={Colors.secondary}
      />
      <View style={styles.divider} />
      <StatItem
        icon="⚔️"
        label="배틀 승률"
        value={`${battleWinRate}%`}
        color={Colors.success}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingVertical: 16,
    paddingHorizontal: 8,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  statIcon: {
    fontSize: 22,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  statLabel: {
    fontSize: 11,
    color: Colors.textMuted,
  },
  divider: {
    width: 1,
    backgroundColor: Colors.border,
    marginVertical: 4,
  },
});
