/**
 * components/ui/Badge.tsx
 *
 * 티어/레벨/상태 뱃지 컴포넌트.
 * 티어별로 컬러가 다르게 적용됨.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/colors';

type TierType = 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM' | 'DIAMOND' | 'MASTER';
type BadgeVariant = 'tier' | 'level' | 'category' | 'priority';

interface TierBadgeProps {
  variant: 'tier';
  value: TierType;
}

interface LevelBadgeProps {
  variant: 'level';
  value: number;
}

interface CategoryBadgeProps {
  variant: 'category';
  value: string;
}

interface PriorityBadgeProps {
  variant: 'priority';
  value: 'urgent' | 'normal' | 'scheduled';
}

type BadgeProps = TierBadgeProps | LevelBadgeProps | CategoryBadgeProps | PriorityBadgeProps;

const TIER_COLORS: Record<TierType, string> = {
  BRONZE: '#CD7F32',
  SILVER: '#C0C0C0',
  GOLD: Colors.accent,
  PLATINUM: '#A8D8EA',
  DIAMOND: '#7EC8E3',
  MASTER: Colors.primary,
};

const TIER_EMOJI: Record<TierType, string> = {
  BRONZE: '🥉',
  SILVER: '🥈',
  GOLD: '🥇',
  PLATINUM: '💎',
  DIAMOND: '🔷',
  MASTER: '👑',
};

const PRIORITY_COLORS: Record<string, string> = {
  urgent: Colors.danger,
  normal: Colors.secondary,
  scheduled: Colors.textMuted,
};

const PRIORITY_LABEL: Record<string, string> = {
  urgent: '긴급',
  normal: '일반',
  scheduled: '예정',
};

export function Badge(props: BadgeProps) {
  if (props.variant === 'tier') {
    const color = TIER_COLORS[props.value];
    return (
      <View style={[styles.base, { borderColor: color, backgroundColor: `${color}22` }]}>
        <Text style={[styles.text, { color }]}>
          {TIER_EMOJI[props.value]} {props.value}
        </Text>
      </View>
    );
  }

  if (props.variant === 'level') {
    return (
      <View style={[styles.base, { borderColor: Colors.accent, backgroundColor: `${Colors.accent}22` }]}>
        <Text style={[styles.text, { color: Colors.accent }]}>Lv.{props.value}</Text>
      </View>
    );
  }

  if (props.variant === 'priority') {
    const color = PRIORITY_COLORS[props.value] ?? Colors.textMuted;
    return (
      <View style={[styles.base, { borderColor: color, backgroundColor: `${color}22` }]}>
        <Text style={[styles.text, { color }]}>{PRIORITY_LABEL[props.value] ?? props.value}</Text>
      </View>
    );
  }

  // category
  return (
    <View style={[styles.base, { borderColor: Colors.secondary, backgroundColor: `${Colors.secondary}22` }]}>
      <Text style={[styles.text, { color: Colors.secondary }]}>{props.value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
