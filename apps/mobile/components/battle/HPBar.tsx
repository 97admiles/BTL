/**
 * components/battle/HPBar.tsx
 *
 * 배틀 HP 바 컴포넌트.
 * HP 비율에 따라 초록→주황→빨강으로 색상이 변한다.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/colors';

interface HPBarProps {
  nickname: string;
  hp: number;
  maxHp: number;
  isPlayer?: boolean;
}

function getHpColor(ratio: number): string {
  if (ratio > 0.5) return Colors.success;
  if (ratio > 0.25) return Colors.accent;
  return Colors.danger;
}

export function HPBar({ nickname, hp, maxHp, isPlayer = false }: HPBarProps) {
  const ratio = Math.max(0, Math.min(hp / maxHp, 1));
  const color = getHpColor(ratio);

  return (
    <View style={[styles.container, isPlayer && styles.playerContainer]}>
      <View style={styles.header}>
        <Text style={styles.nickname}>{nickname}</Text>
        <Text style={[styles.hpText, { color }]}>
          {hp}/{maxHp}
        </Text>
      </View>
      <View style={styles.barTrack}>
        <View
          style={[
            styles.barFill,
            { width: `${ratio * 100}%`, backgroundColor: color },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 10,
    gap: 6,
    flex: 1,
  },
  playerContainer: {
    borderColor: Colors.primary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nickname: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.text,
  },
  hpText: {
    fontSize: 12,
    fontWeight: '800',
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
    borderRadius: 4,
  },
});
