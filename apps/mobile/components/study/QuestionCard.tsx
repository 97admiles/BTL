/**
 * components/study/QuestionCard.tsx
 *
 * 문제 카드 컴포넌트. 문제 텍스트, 카테고리, 난이도를 표시.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Colors } from '@/constants/colors';
import type { MockQuestion } from '@/constants/mock-questions';

interface QuestionCardProps {
  question: MockQuestion;
  questionNumber: number;
  totalQuestions: number;
}

const DIFFICULTY_STARS = ['', '★', '★★', '★★★', '★★★★', '★★★★★'];
const CATEGORY_LABEL: Record<MockQuestion['category'], string> = {
  vocabulary: '어휘',
  grammar: '문법',
  reading: '독해',
  business: '비즈니스',
};

export function QuestionCard({ question, questionNumber, totalQuestions }: QuestionCardProps) {
  return (
    <Card variant="highlight" style={styles.container}>
      <View style={styles.meta}>
        <Badge variant="category" value={CATEGORY_LABEL[question.category]} />
        <Text style={styles.difficulty}>
          {DIFFICULTY_STARS[question.difficulty]}
        </Text>
        <Text style={styles.counter}>
          {questionNumber}/{totalQuestions}
        </Text>
      </View>

      <Text style={styles.question}>{question.question}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
    minHeight: 120,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  difficulty: {
    fontSize: 12,
    color: Colors.accent,
    flex: 1,
  },
  counter: {
    fontSize: 12,
    color: Colors.textMuted,
    fontVariant: ['tabular-nums'],
  },
  question: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    lineHeight: 26,
  },
});
