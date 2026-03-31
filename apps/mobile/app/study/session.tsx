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
import { View, Text, ScrollView, StyleSheet, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/colors';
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

// 세션 완료 결과 화면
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
  // 정답률 80% 이상이면 카드 획득 (mock 규칙)
  const cardsEarned = records.filter((r) => r.isCorrect).length;

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.resultContent}>
      <Text style={styles.resultEmoji}>
        {correctRate >= 80 ? '🏆' : correctRate >= 60 ? '👍' : '💪'}
      </Text>
      <Text style={styles.resultTitle}>세션 완료!</Text>

      <Card variant="highlight" style={styles.resultStats}>
        <View style={styles.resultStatRow}>
          <Text style={styles.resultStatLabel}>정답</Text>
          <Text style={[styles.resultStatValue, { color: Colors.success }]}>
            {correctCount}/{totalQuestions}
          </Text>
        </View>
        <View style={styles.resultStatRow}>
          <Text style={styles.resultStatLabel}>정답률</Text>
          <Text
            style={[
              styles.resultStatValue,
              {
                color:
                  correctRate >= 80
                    ? Colors.success
                    : correctRate >= 60
                    ? Colors.accent
                    : Colors.danger,
              },
            ]}
          >
            {correctRate}%
          </Text>
        </View>
        <View style={styles.resultStatRow}>
          <Text style={styles.resultStatLabel}>획득 카드</Text>
          <Text style={[styles.resultStatValue, { color: Colors.secondary }]}>
            +{cardsEarned}장
          </Text>
        </View>
      </Card>

      {correctRate < 80 && (
        <Card variant="danger" style={styles.reviewHint}>
          <Text style={styles.reviewHintText}>
            🔁 틀린 문제 {totalQuestions - correctCount}개가 복습 큐에 추가됩니다.
          </Text>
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

  // 세션 시작 시 문제 고정 — 세션 중 shuffle 방지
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

  return (
    <View style={styles.container}>
      {/* 진행 상태 바 */}
      <View style={styles.progressContainer}>
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${((currentIndex + (isAnswered ? 1 : 0)) / questions.length) * 100}%` },
            ]}
          />
        </View>
        <Text style={styles.progressText}>
          {currentIndex + 1}/{questions.length}
        </Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.sessionContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 문제 카드 */}
        <QuestionCard
          question={currentQuestion}
          questionNumber={currentIndex + 1}
          totalQuestions={questions.length}
        />

        {/* 보기 */}
        <AnswerOptions
          options={currentQuestion.options}
          correctIndex={currentQuestion.correctIndex}
          selectedIndex={selectedIndex}
          onSelect={handleSelect}
        />

        {/* 해설 (정답 선택 후 표시) */}
        {isAnswered && (
          <Card
            variant={isCorrect ? 'highlight' : 'danger'}
            style={styles.explanationCard}
          >
            <Text style={[styles.feedbackLabel, { color: isCorrect ? Colors.success : Colors.danger }]}>
              {isCorrect ? '✓ 정답입니다!' : '✗ 오답입니다'}
            </Text>
            <Text style={styles.explanationText}>{currentQuestion.explanation}</Text>
          </Card>
        )}

        {/* 다음 문제 버튼 */}
        {isAnswered && (
          <Button
            label={currentIndex + 1 >= questions.length ? '결과 확인' : '다음 문제 →'}
            variant="primary"
            size="lg"
            fullWidth
            onPress={handleNext}
          />
        )}

        <View style={{ height: 24 }} />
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
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
    backgroundColor: Colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  progressTrack: {
    flex: 1,
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },
  progressText: {
    fontSize: 13,
    color: Colors.textMuted,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
    width: 32,
    textAlign: 'right',
  },
  scroll: {
    flex: 1,
  },
  sessionContent: {
    padding: 16,
    gap: 14,
  },
  explanationCard: {
    padding: 14,
    gap: 8,
  },
  feedbackLabel: {
    fontSize: 15,
    fontWeight: '800',
  },
  explanationText: {
    fontSize: 13,
    color: Colors.text,
    lineHeight: 20,
  },
  // Result screen
  resultContent: {
    padding: 24,
    alignItems: 'center',
    gap: 16,
    paddingBottom: 40,
  },
  resultEmoji: {
    fontSize: 72,
    marginTop: 20,
  },
  resultTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: Colors.text,
  },
  resultStats: {
    width: '100%',
    gap: 12,
  },
  resultStatRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resultStatLabel: {
    fontSize: 15,
    color: Colors.textMuted,
  },
  resultStatValue: {
    fontSize: 22,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  reviewHint: {
    width: '100%',
    padding: 12,
  },
  reviewHintText: {
    fontSize: 13,
    color: Colors.danger,
    fontWeight: '600',
  },
  resultActions: {
    width: '100%',
    gap: 10,
    marginTop: 8,
  },
});
