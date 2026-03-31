/**
 * components/battle/BattleCard.tsx
 *
 * JRPG 커맨드 메뉴 스타일 카드 선택 버튼.
 * 4장이 한 행에 들어가는 컴팩트 레이아웃.
 * 선택 시 ▶ 커서로 강조.
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Colors } from '@/constants/colors';
import { FontSize, Spacing } from '@/constants/design-tokens';
import type { MockSkillCard } from '@/constants/mock-cards';

interface BattleCardProps {
  card: MockSkillCard;
  isSelected: boolean;
  onSelect: (card: MockSkillCard) => void;
  disabled?: boolean;
}

const CATEGORY_COLORS: Record<string, string> = {
  vocabulary: Colors.pixelGreen,
  grammar: Colors.pixelBlue,
  reading: Colors.pixelYellow,
  business: Colors.pixelPurple,
};

const CATEGORY_LABELS: Record<string, string> = {
  vocabulary: 'VOC',
  grammar: 'GRM',
  reading: 'RDG',
  business: 'BIZ',
};

export function BattleCard({ card, isSelected, onSelect, disabled = false }: BattleCardProps) {
  const typeColor = CATEGORY_COLORS[card.questionCategory] ?? Colors.pixelGreen;
  const typeLabel = CATEGORY_LABELS[card.questionCategory] ?? '???';

  return (
    <TouchableOpacity
      style={[styles.container, isSelected && styles.selected, disabled && styles.disabled]}
      onPress={() => !disabled && onSelect(card)}
      activeOpacity={0.8}
      disabled={disabled}
    >
      {isSelected && <Text style={styles.cursor}>▶</Text>}
      <Text style={styles.emoji}>{card.emoji}</Text>
      <Text style={styles.name} numberOfLines={1}>{card.name}</Text>
      <Text style={styles.power}>ATK {card.power}</Text>
      <View style={[styles.typeBadge, { backgroundColor: typeColor }]}>
        <Text style={styles.typeText}>{typeLabel}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.xs,
    backgroundColor: Colors.pixelBg,
    borderWidth: 2,
    borderColor: Colors.pixelBorder,
    gap: 2,
  },
  selected: {
    borderColor: Colors.pixelYellow,
    backgroundColor: '#1a1a0e',
  },
  disabled: {
    opacity: 0.4,
  },
  cursor: {
    position: 'absolute',
    top: 2,
    left: 2,
    fontSize: 8,
    color: Colors.pixelYellow,
  },
  emoji: {
    fontSize: 20,
  },
  name: {
    fontSize: FontSize.xs,
    fontWeight: '700',
    color: Colors.text,
    textAlign: 'center',
  },
  power: {
    fontSize: 9,
    fontWeight: '800',
    color: Colors.pixelRed,
    fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace' }),
  },
  typeBadge: {
    paddingHorizontal: 4,
    paddingVertical: 1,
  },
  typeText: {
    fontSize: 7,
    fontWeight: '900',
    color: Colors.pixelBg,
    letterSpacing: 0.5,
    fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace' }),
  },
});
