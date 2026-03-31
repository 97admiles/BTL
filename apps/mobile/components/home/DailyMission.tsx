/**
 * components/home/DailyMission.tsx
 *
 * 오늘의 미션 카드. 목표 달성 진행률을 시각적으로 보여준다.
 * 홈 화면에서는 히어로 카드에 인라인되지만, 다른 곳에서 독립 사용 가능.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Colors } from '@/constants/colors';
import { Spacing, FontSize, FontWeight, BorderRadius } from '@/constants/design-tokens';

interface DailyMissionProps {
  target: number;
  completed: number;
}

export function DailyMission({ target, completed }: DailyMissionProps) {
  const progress = Math.min(completed / target, 1);
  const isDone = progress >= 1;

  return (
    <Card variant={isDone ? 'accent' : 'highlight'} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.icon}>🎯</Text>
        <View style={styles.titleGroup}>
          <Text style={styles.title}>오늘의 미션</Text>
          <Text style={styles.subtitle}>
            {isDone ? '완료! 내일도 도전하세요' : `${completed}/${target} 문제 완료`}
          </Text>
        </View>
        <Text style={styles.percentage}>{Math.round(progress * 100)}%</Text>
      </View>

      <View style={styles.barTrack}>
        <View
          style={[
            styles.barFill,
            { width: `${progress * 100}%` },
            isDone && styles.barFillDone,
          ]}
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  icon: {
    fontSize: 24,
  },
  titleGroup: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  subtitle: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
  },
  percentage: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.black,
    color: Colors.primary,
    fontVariant: ['tabular-nums'],
  },
  barTrack: {
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },
  barFillDone: {
    backgroundColor: Colors.success,
  },
});
