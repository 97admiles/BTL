import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Colors } from '@/constants/colors';
import { Spacing, BorderRadius, FontSize, FontWeight } from '@/constants/design-tokens';
import type { MockQuestion } from '@/constants/mock-questions';

interface QuestionCardProps {
  question: MockQuestion;
  questionNumber: number;
  totalQuestions: number;
}

const DIFFICULTY_COLOR = [
  Colors.textMuted,
  Colors.success,
  Colors.secondary,
  Colors.accent,
  Colors.danger,
  Colors.primary,
];

const CATEGORY_LABEL: Record<MockQuestion['category'], string> = {
  vocabulary: '어휘',
  grammar: '문법',
  reading: '독해',
  business: '비즈니스',
};

function DifficultyDots({ level }: { level: number }) {
  return (
    <View style={styles.dotsRow}>
      {[1, 2, 3, 4, 5].map((i) => (
        <View
          key={i}
          style={[
            styles.dot,
            i <= level
              ? { backgroundColor: DIFFICULTY_COLOR[level] }
              : { backgroundColor: Colors.border },
          ]}
        />
      ))}
    </View>
  );
}

export function QuestionCard({ question, questionNumber, totalQuestions }: QuestionCardProps) {
  return (
    <Card variant="highlight" style={styles.container}>
      <View style={styles.meta}>
        <Badge variant="category" value={CATEGORY_LABEL[question.category]} />
        <DifficultyDots level={question.difficulty} />
        <View style={styles.counterBadge}>
          <Text style={styles.counterText}>
            {questionNumber}/{totalQuestions}
          </Text>
        </View>
      </View>

      <Text style={styles.question}>{question.question}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.lg,
    minHeight: 130,
    borderRadius: BorderRadius.lg,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: Spacing.xs + 1,
    flex: 1,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  counterBadge: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  counterText: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    fontWeight: FontWeight.bold,
    fontVariant: ['tabular-nums'],
  },
  question: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    lineHeight: 30,
    letterSpacing: -0.3,
  },
});
