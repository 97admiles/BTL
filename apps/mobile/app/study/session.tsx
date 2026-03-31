/**
 * app/study/session.tsx
 *
 * 문제 풀이 세션 화면.
 * - 진행 상태 바 (n/total)
 * - QuestionCard + AnswerOptions
 * - 정답/오답 즉시 피드백 + 해설
 * - 세션 완료 시: 결과 요약 (정답률, 획득 카드 수)
 *
 * TODO: getSessionQuestions를 실제 추천 API (useRecommendedQuestions)로 교체.
 * TODO: 세션 완료 결과를 POST /api/study-sessions로 전송.
 * TODO: 정답 시 스킬카드 생성/업데이트 API 연동.
 */

import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/colors';
import { Spacing, BorderRadius, FontSize, FontWeight } from '@/constants/design-tokens';
import { getSessionQuestions } from '@/constants/mock-questions';
import { QuestionCard } from '@/components/study/QuestionCard';
import { AnswerOptions } from '@/components/study/AnswerOptions';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const SESSION_SIZE = 5;

interface AnswerRecord {
  questionId: string;
  selectedIndex: number;
  isCorrect: boolean;
}

function SessionResult({
  records,
  totalQuestions,
  onRetry,
  onHome,
}: {
  records: AnswerRecord[];
  totalQuestions: number;
  onRetry: () => void;
  onHome: () => void;
}) {
  const correctCount = records.filter((r) => r.isCorrect).length;
  const correctRate = Math.round((correctCount / totalQuestions) * 100);
  const cardsEarned = records.filter((r) => r.isCorrect).length;
  const wrongCount = totalQuestions - correctCount;

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.resultContent}>
      <Text style={styles.resultEmoji}>
        {correctRate >= 80 ? '🏆' : correctRate >= 60 ? '👍' : '💪'}
      </Text>
      <Text style={styles.resultTitle}>세션 완료!</Text>
      <Text style={styles.resultSubtitle}>
        {correctRate >= 80 ? '훌륭해요! 카드가 강화됩니다' : correctRate >= 60 ? '좋은 결과예요!' : '계속 도전하세요!'}
      </Text>

      <View style={styles.resultStatsGrid}>
        <View style={styles.resultStatBox}>
          <Text style={[styles.resultStatBigValue, { color: Colors.success }]}>
            {correctCount}/{totalQuestions}
          </Text>
          <Text style={styles.resultStatSmallLabel}>정답</Text>
        </View>
        <View style={styles.resultStatBox}>
          <Text style={[
            styles.resultStatBigValue,
            {
              color: correctRate >= 80
                ? Colors.success
                : correctRate >= 60
                ? Colors.accent
                : Colors.danger,
            },
          ]}>
            {correctRate}%
          </Text>
          <Text style={styles.resultStatSmallLabel}>정답률</Text>
        </View>
      </View>

      {cardsEarned > 0 && (
        <View style={styles.cardEarnBanner}>
          <Text style={styles.cardEarnEmoji}>🃏</Text>
          <View style={styles.cardEarnInfo}>
            <Text style={styles.cardEarnTitle}>카드 획득!</Text>
            <Text style={styles.cardEarnValue}>+{cardsEarned}장 스킬카드</Text>
          </View>
        </View>
      )}

      {wrongCount > 0 && (
        <Card variant="danger" style={styles.reviewHint}>
          <View style={styles.reviewHintRow}>
            <Text style={styles.reviewHintIcon}>🔁</Text>
            <View style={styles.reviewHintContent}>
              <Text style={styles.reviewHintTitle}>복습 큐 추가</Text>
              <Text style={styles.reviewHintText}>
                틀린 문제 {wrongCount}개가 복습 큐에 추가됩니다
              </Text>
            </View>
          </View>
        </Card>
      )}

      <View style={styles.resultActions}>
        <Button label="다시 풀기" variant="primary" size="lg" fullWidth onPress={onRetry} />
        <Button label="홈으로" variant="ghost" size="lg" fullWidth onPress={onHome} />
      </View>
    </ScrollView>
  );
}

export default function SessionScreen() {
  const router = useRouter();
  const questions = useMemo(() => getSessionQuestions(SESSION_SIZE), []);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = questions[currentIndex];
  const isAnswered = selectedIndex !== null;
  const isCorrect = isAnswered && selectedIndex === currentQuestion?.correctIndex;

  function handleSelect(index: number) {
    if (selectedIndex !== null || !currentQuestion) return;
    setSelectedIndex(index);
    setRecords((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        selectedIndex: index,
        isCorrect: index === currentQuestion.correctIndex,
      },
    ]);
  }

  function handleNext() {
    if (currentIndex + 1 >= questions.length) {
      setIsFinished(true);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedIndex(null);
    }
  }

  function handleRetry() {
    setCurrentIndex(0);
    setSelectedIndex(null);
    setRecords([]);
    setIsFinished(false);
  }

  if (isFinished) {
    return (
      <SessionResult
        records={records}
        totalQuestions={questions.length}
        onRetry={handleRetry}
        onHome={() => router.replace('/(tabs)')}
      />
    );
  }

  if (!currentQuestion) {
    return null;
  }

  const progressPercent = ((currentIndex + (isAnswered ? 1 : 0)) / questions.length) * 100;

  return (
    <View style={styles.container}>
      {/* 진행 상태 바 */}
      <View style={styles.progressContainer}>
        <View style={styles.progressTrack}>
          <View
            style={[styles.progressFill, { width: `${progressPercent}%` }]}
          />
        </View>
        <View style={styles.progressCounterBadge}>
          <Text style={styles.progressText}>
            {currentIndex + 1} / {questions.length}
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.sessionContent}
        showsVerticalScrollIndicator={false}
      >
        <QuestionCard
          question={currentQuestion}
          questionNumber={currentIndex + 1}
          totalQuestions={questions.length}
        />

        <AnswerOptions
          options={currentQuestion.options}
          correctIndex={currentQuestion.correctIndex}
          selectedIndex={selectedIndex}
          onSelect={handleSelect}
        />

        {isAnswered && (
          <Card
            variant={isCorrect ? 'highlight' : 'danger'}
            style={styles.explanationCard}
          >
            <View style={styles.feedbackRow}>
              <View style={[
                styles.feedbackIcon,
                { backgroundColor: isCorrect ? `${Colors.success}22` : `${Colors.danger}22` },
              ]}>
                <Text style={styles.feedbackIconText}>
                  {isCorrect ? '✓' : '✗'}
                </Text>
              </View>
              <Text style={[styles.feedbackLabel, { color: isCorrect ? Colors.success : Colors.danger }]}>
                {isCorrect ? '정답입니다!' : '오답입니다'}
              </Text>
            </View>
            <Text style={styles.explanationText}>{currentQuestion.explanation}</Text>
          </Card>
        )}

        {isAnswered && (
          <Button
            label={currentIndex + 1 >= questions.length ? '결과 확인' : '다음 문제 →'}
            variant="primary"
            size="lg"
            fullWidth
            onPress={handleNext}
          />
        )}

        <View style={{ height: Spacing.xxl }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
    backgroundColor: Colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  progressTrack: {
    flex: 1,
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 4,
  },
  progressCounterBadge: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 1,
  },
  progressText: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    fontWeight: FontWeight.bold,
    fontVariant: ['tabular-nums'],
  },
  scroll: {
    flex: 1,
  },
  sessionContent: {
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  explanationCard: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  feedbackRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  feedbackIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  feedbackIconText: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.extrabold,
    color: Colors.text,
  },
  feedbackLabel: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.extrabold,
  },
  explanationText: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  // Result screen
  resultContent: {
    padding: Spacing.xxl,
    alignItems: 'center',
    gap: Spacing.lg,
    paddingBottom: Spacing.xxxxl,
  },
  resultEmoji: {
    fontSize: 80,
    marginTop: Spacing.xxl,
  },
  resultTitle: {
    fontSize: FontSize.xxxl,
    fontWeight: FontWeight.black,
    color: Colors.text,
    letterSpacing: -0.5,
  },
  resultSubtitle: {
    fontSize: FontSize.base,
    color: Colors.textMuted,
  },
  resultStatsGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
    width: '100%',
  },
  resultStatBox: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  resultStatBigValue: {
    fontSize: FontSize.xxxl,
    fontWeight: FontWeight.black,
    fontVariant: ['tabular-nums'],
  },
  resultStatSmallLabel: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    fontWeight: FontWeight.medium,
  },
  cardEarnBanner: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: `${Colors.secondary}15`,
    borderWidth: 1,
    borderColor: `${Colors.secondary}44`,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
  },
  cardEarnEmoji: {
    fontSize: 32,
  },
  cardEarnInfo: {
    flex: 1,
    gap: 2,
  },
  cardEarnTitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.secondary,
  },
  cardEarnValue: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.black,
    color: Colors.text,
  },
  reviewHint: {
    width: '100%',
    padding: Spacing.lg,
  },
  reviewHintRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  reviewHintIcon: {
    fontSize: 24,
  },
  reviewHintContent: {
    flex: 1,
    gap: 2,
  },
  reviewHintTitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.danger,
  },
  reviewHintText: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
  },
  resultActions: {
    width: '100%',
    gap: Spacing.md,
    marginTop: Spacing.sm,
  },
});
