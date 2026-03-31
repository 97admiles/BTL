/**
 * components/battle/BattleCard.tsx
 *
 * 배틀에서 사용하는 카드 선택 버튼 컴포넌트.
 * 선택 시 primary 보더로 강조.
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '@/constants/colors';
import type { MockSkillCard } from '@/constants/mock-cards';

interface BattleCardProps {
  card: MockSkillCard;
  isSelected: boolean;
  onSelect: (card: MockSkillCard) => void;
  disabled?: boolean;
}

export function BattleCard({ card, isSelected, onSelect, disabled = false }: BattleCardProps) {
  return (
    <TouchableOpacity
      style={[styles.container, isSelected && styles.selected, disabled && styles.disabled]}
      onPress={() => !disabled && onSelect(card)}
      activeOpacity={0.8}
      disabled={disabled}
    >
      <Text style={styles.emoji}>{card.emoji}</Text>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{card.name}</Text>
        <Text style={styles.power}>⚔️ {card.power}</Text>
      </View>
      {isSelected && (
        <View style={styles.selectedIndicator}>
          <Text style={styles.checkmark}>✓</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.border,
    padding: 12,
  },
  selected: {
    borderColor: Colors.primary,
    backgroundColor: `${Colors.primary}22`,
  },
  disabled: {
    opacity: 0.5,
  },
  emoji: {
    fontSize: 28,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.text,
  },
  power: {
    fontSize: 12,
    color: Colors.danger,
    marginTop: 2,
  },
  selectedIndicator: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    fontSize: 12,
    color: Colors.text,
    fontWeight: '800',
  },
});
