/**
 * components/ui/Badge.tsx
 *
 * 티어/레벨/카테고리/우선순위 뱃지. 필 쉐이프, 절제된 컬러.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/colors';
import { BorderRadius, FontSize, FontWeight, Spacing } from '@/constants/design-tokens';

type TierType = 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM' | 'DIAMOND' | 'MASTER';

interface TierBadgeProps { variant: 'tier'; value: TierType }
interface LevelBadgeProps { variant: 'level'; value: number }
interface CategoryBadgeProps { variant: 'category'; value: string }
interface PriorityBadgeProps { variant: 'priority'; value: 'urgent' | 'normal' | 'scheduled' }

type BadgeProps = TierBadgeProps | LevelBadgeProps | CategoryBadgeProps | PriorityBadgeProps;

const TIER_CONFIG: Record<TierType, { color: string; label: string }> = {
  BRONZE: { color: '#A0785A', label: 'BRONZE' },
  SILVER: { color: '#9EAAB8', label: 'SILVER' },
  GOLD: { color: '#D4A853', label: 'GOLD' },
  PLATINUM: { color: '#7EC8E3', label: 'PLATINUM' },
  DIAMOND: { color: '#5BA8D0', label: 'DIAMOND' },
  MASTER: { color: '#A388E8', label: 'MASTER' },
};

const PRIORITY_CONFIG: Record<string, { color: string; label: string }> = {
  urgent: { color: Colors.danger, label: '긴급' },
  normal: { color: Colors.secondary, label: '일반' },
  scheduled: { color: Colors.textMuted, label: '예정' },
};

export function Badge(props: BadgeProps) {
  let color: string;
  let label: string;

  if (props.variant === 'tier') {
    const config = TIER_CONFIG[props.value];
    color = config.color;
    label = config.label;
  } else if (props.variant === 'level') {
    color = Colors.accent;
    label = `Lv.${props.value}`;
  } else if (props.variant === 'priority') {
    const config = PRIORITY_CONFIG[props.value] ?? { color: Colors.textMuted, label: props.value };
    color = config.color;
    label = config.label;
  } else {
    color = Colors.secondary;
    label = props.value;
  }

  return (
    <View style={[styles.base, { borderColor: `${color}50`, backgroundColor: `${color}12` }]}>
      <Text style={[styles.text, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: 1,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    letterSpacing: 0.5,
  },
});
