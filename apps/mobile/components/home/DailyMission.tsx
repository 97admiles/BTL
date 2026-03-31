/**
 * components/home/DailyMission.tsx
 *
 * 오늘의 미션 카드. 목표 달성 진행률을 시각적으로 보여준다.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Colors } from '@/constants/colors';

interface DailyMissionProps {
  target: number;
  completed: number;
}

export function DailyMission({ target, completed }: DailyMissionProps) {
  const progress = Math.min(completed / target, 1);
  const isDone = progress >= 1;

  return (
    <Card variant="highlight" style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.icon}>🎯</Text>
        <View style={styles.titleGroup}>
          <Text style={styles.title}>오늘의 미션</Text>
          <Text style={styles.subtitle}>
            {isDone ? '완료! 내일도 도전하세요 🎉' : `${completed}/${target} 문제 완료`}
          </Text>
        </View>
        <Text style={styles.percentage}>{Math.round(progress * 100)}%</Text>
      </View>

      {/* 진행률 바 */}
      <View style={styles.barTrack}>
        <View
          style={[
            styles.barFill,
            { width: `${progress * 100}%` },
            isDone && styles.barFillDone,
          ]}
        />
      </View>

      <Text style={styles.detail}>
        영어 어휘 학습 · 목표 {target}문제
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  icon: {
    fontSize: 28,
  },
  titleGroup: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text,
  },
  subtitle: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  percentage: {
    fontSize: 20,
    fontWeight: '900',
    color: Colors.accent,
    // 게임 수치는 모노스페이스 느낌
    fontVariant: ['tabular-nums'],
  },
  barTrack: {
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 4,
  },
  barFillDone: {
    backgroundColor: Colors.success,
  },
  detail: {
    fontSize: 11,
    color: Colors.textMuted,
  },
});
