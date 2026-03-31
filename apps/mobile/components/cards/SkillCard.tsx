import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Badge } from '@/components/ui/Badge';
import { Colors } from '@/constants/colors';
import { Spacing, BorderRadius, FontSize, FontWeight } from '@/constants/design-tokens';
import type { MockSkillCard } from '@/constants/mock-cards';

interface SkillCardProps {
  card: MockSkillCard;
  onPress: (card: MockSkillCard) => void;
}

const CATEGORY_TINT: Record<string, string> = {
  vocabulary: Colors.primary,
  grammar: Colors.secondary,
  reading: Colors.accent,
  business: Colors.danger,
};

const LEVEL_BORDER: Record<number, string> = {
  1: Colors.border,
  2: Colors.secondary,
  3: Colors.primary,
  4: Colors.accent,
  5: '#FFD700',
};

const LEVEL_GLOW_OPACITY: Record<number, number> = {
  1: 0,
  2: 0.1,
  3: 0.15,
  4: 0.25,
  5: 0.4,
};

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

function StarRating({ level }: { level: number }) {
  return (
    <Text style={starStyles.text}>
      {'★'.repeat(level)}
      {'☆'.repeat(5 - level)}
    </Text>
  );
}

const starStyles = StyleSheet.create({
  text: {
    fontSize: FontSize.xs,
    color: Colors.accent,
    letterSpacing: 1,
  },
});

export function SkillCard({ card, onPress }: SkillCardProps) {
  const borderColor = LEVEL_BORDER[card.level] ?? Colors.border;
  const tint = CATEGORY_TINT[card.questionCategory] ?? Colors.primary;
  const glowOpacity = LEVEL_GLOW_OPACITY[card.level] ?? 0;

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          borderColor,
          shadowColor: borderColor,
          shadowOpacity: glowOpacity,
        },
      ]}
      onPress={() => onPress(card)}
      activeOpacity={0.85}
    >
      <View style={styles.levelCorner}>
        <Text style={styles.levelText}>Lv.{card.level}</Text>
      </View>

      <View style={[styles.artArea, { backgroundColor: `${tint}12` }]}>
        <Text style={styles.emoji}>{card.emoji}</Text>
        <StarRating level={card.level} />
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{card.name}</Text>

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
    borderRadius: BorderRadius.lg,
    borderWidth: 1.5,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 10,
    elevation: 4,
    position: 'relative',
  },
  levelCorner: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    zIndex: 1,
    backgroundColor: Colors.surfaceElevated,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  levelText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    color: Colors.accent,
  },
  artArea: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xl,
    gap: Spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  emoji: {
    fontSize: 44,
  },
  info: {
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  name: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  stats: {
    gap: Spacing.xs + 1,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 1,
  },
  statLabel: {
    fontSize: FontSize.xs,
    width: 16,
  },
  statNum: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    width: 28,
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
});
