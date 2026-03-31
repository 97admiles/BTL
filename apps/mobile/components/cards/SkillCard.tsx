/**
 * components/cards/SkillCard.tsx
 *
 * 스킬카드 그리드 아이템 컴포넌트.
 * 카드는 학습 자산 모델임 — 이모지 캐릭터, 레벨, 스탯 바 표시.
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Badge } from '@/components/ui/Badge';
import { Colors } from '@/constants/colors';
import type { MockSkillCard } from '@/constants/mock-cards';

interface SkillCardProps {
  card: MockSkillCard;
  onPress: (card: MockSkillCard) => void;
}

function StatBar({ value, max = 100, color }: { value: number; max?: number; color: string }) {
  return (
    <View style={statStyles.track}>
      <View style={[statStyles.fill, { width: `${(value / max) * 100}%`, backgroundColor: color }]} />
    </View>
  );
}

const statStyles = StyleSheet.create({
  track: {
    flex: 1,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 2,
  },
});

export function SkillCard({ card, onPress }: SkillCardProps) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(card)}
      activeOpacity={0.85}
    >
      {/* 이모지 캐릭터 영역 */}
      <View style={styles.artArea}>
        <Text style={styles.emoji}>{card.emoji}</Text>
      </View>

      {/* 카드 정보 */}
      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>{card.name}</Text>
          <Badge variant="level" value={card.level} />
        </View>

        {/* 스탯 바 */}
        <View style={styles.stats}>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>⚔️</Text>
            <StatBar value={card.power} color={Colors.danger} />
            <Text style={styles.statNum}>{card.power}</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>🛡️</Text>
            <StatBar value={card.defense} color={Colors.secondary} />
            <Text style={styles.statNum}>{card.defense}</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>📖</Text>
            <StatBar value={card.masteryRate} color={Colors.success} />
            <Text style={styles.statNum}>{card.masteryRate}%</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    // 입체감
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  artArea: {
    backgroundColor: Colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  emoji: {
    fontSize: 42,
  },
  info: {
    padding: 10,
    gap: 8,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  name: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: Colors.text,
  },
  stats: {
    gap: 5,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statLabel: {
    fontSize: 10,
    width: 16,
  },
  statNum: {
    fontSize: 10,
    color: Colors.textMuted,
    width: 28,
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
});
