/**
 * app/review/index.tsx
 *
 * 복습/리포트 화면.
 * - 약점 영역 분석 (카테고리별 오답률)
 * - 우선순위 기반 복습 큐 목록
 * - 소스(학습/배틀) 필터
 * - 항목 완료 처리 (로컬 state)
 * - 학습 유지율 예측
 *
 * TODO: 실제 서비스에서는 review API + report API로 교체.
 */

import React, { useMemo, useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/colors';
import { Spacing, BorderRadius, FontSize, FontWeight } from '@/constants/design-tokens';
import { MOCK_REVIEW_ITEMS, sortReviewByPriority } from '@/constants/mock-review';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

type SourceFilter = 'all' | 'battle' | 'study';

const CATEGORY_LABEL: Record<string, string> = {
  vocabulary: '어휘',
  grammar: '문법',
  reading: '독해',
  business: '비즈니스',
};

const WEAKNESS_ANALYSIS = [
  { category: 'grammar', label: '영어 문법', failRate: 67, totalFails: 7, color: Colors.danger },
  { category: 'vocabulary', label: '영어 어휘', failRate: 43, totalFails: 4, color: Colors.accent },
  { category: 'business', label: '비즈니스 영어', failRate: 38, totalFails: 3, color: Colors.secondary },
  { category: 'reading', label: '영어 독해', failRate: 20, totalFails: 1, color: Colors.success },
];

function calculateRetention(doneCount: number, totalCount: number): number {
  if (totalCount === 0) return 100;
  return Math.min(99, Math.round(55 + (doneCount / totalCount) * 40));
}

export default function ReviewScreen() {
  const router = useRouter();
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  const filteredItems = useMemo(() => {
    const base =
      sourceFilter === 'all'
        ? MOCK_REVIEW_ITEMS
        : MOCK_REVIEW_ITEMS.filter((item) => item.source === sourceFilter);
    return sortReviewByPriority(base);
  }, [sourceFilter]);

  const totalCount = filteredItems.length;
  const doneCount = filteredItems.filter((item) => completedIds.includes(item.id)).length;
  const remainCount = totalCount - doneCount;
  const urgentRemain = filteredItems.filter(
    (item) => item.priority === 'urgent' && !completedIds.includes(item.id),
  ).length;
  const retentionScore = calculateRetention(doneCount, totalCount);

  function toggleComplete(id: string) {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id],
    );
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* 복습 요약 */}
      <Card variant="highlight" style={styles.summaryCard}>
        <Text style={styles.summaryLabel}>오늘의 복습 현황</Text>
        <View style={styles.summaryGrid}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{remainCount}</Text>
            <Text style={styles.summaryItemLabel}>남은 복습</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, { color: Colors.danger }]}>{urgentRemain}</Text>
            <Text style={styles.summaryItemLabel}>긴급</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, { color: Colors.success }]}>{doneCount}</Text>
            <Text style={styles.summaryItemLabel}>완료</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, { color: Colors.secondary }]}>{retentionScore}%</Text>
            <Text style={styles.summaryItemLabel}>유지율 예측</Text>
          </View>
        </View>
      </Card>

      {/* 약점 영역 분석 */}
      <Card style={styles.weaknessCard}>
        <View style={styles.weaknessHeader}>
          <Text style={styles.weaknessTitle}>약점 영역 분석</Text>
          <Text style={styles.weaknessSubtitle}>최근 30일</Text>
        </View>
        {WEAKNESS_ANALYSIS.map((item) => (
          <View key={item.category} style={styles.weaknessRow}>
            <Text style={styles.weaknessCategoryLabel}>{item.label}</Text>
            <View style={styles.weaknessBarContainer}>
              <View style={styles.weaknessBarTrack}>
                <View
                  style={[
                    styles.weaknessBarFill,
                    { width: `${item.failRate}%`, backgroundColor: item.color },
                  ]}
                />
              </View>
              <Text style={[styles.weaknessFailRate, { color: item.color }]}>
                {item.failRate}%
              </Text>
            </View>
          </View>
        ))}
        <View style={styles.weaknessNoteWrap}>
          <Text style={styles.weaknessNote}>
            문법 집중 복습을 권장합니다. 배틀 승률 향상에 직결됩니다.
          </Text>
        </View>
      </Card>

      {/* 빠른 액션 */}
      <View style={styles.quickActions}>
        <Button
          label="복습 세션 시작"
          variant="primary"
          size="md"
          fullWidth
          onPress={() => router.push('/study/session')}
        />
        <Button
          label="배틀로 실전 검증"
          variant="ghost"
          size="md"
          fullWidth
          onPress={() => router.push('/(tabs)/battle')}
        />
      </View>

      {/* 소스 필터 */}
      <View style={styles.filterRow}>
        {(['all', 'battle', 'study'] as const).map((filter) => (
          <TouchableOpacity
            key={filter}
            onPress={() => setSourceFilter(filter)}
            style={[styles.filterBtn, sourceFilter === filter && styles.filterBtnActive]}
            activeOpacity={0.85}
          >
            <Text style={[styles.filterText, sourceFilter === filter && styles.filterTextActive]}>
              {filter === 'all' ? '전체' : filter === 'battle' ? '⚔️ 배틀' : '📚 학습'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>복습 큐</Text>
        <Text style={styles.sectionCount}>{remainCount}개 남음</Text>
      </View>

      {filteredItems.map((item) => {
        const completed = completedIds.includes(item.id);
        return (
          <Card key={item.id} style={[styles.reviewCard, completed && styles.reviewCardDone]}>
            <View style={styles.reviewTopRow}>
              <Badge variant="priority" value={item.priority} />
              <Badge variant="category" value={CATEGORY_LABEL[item.category] ?? item.category} />
              <View style={styles.reviewSourceBadge}>
                <Text style={styles.reviewSourceText}>
                  {item.source === 'battle' ? '⚔️ 배틀' : '📚 학습'}
                </Text>
              </View>
            </View>

            <Text style={[styles.questionText, completed && styles.completedText]}>
              {item.questionPreview}
            </Text>

            <View style={styles.metaRow}>
              <View style={styles.metaItem}>
                <Text style={[styles.metaValue, { color: Colors.danger }]}>{item.failCount}</Text>
                <Text style={styles.metaLabel}>오답</Text>
              </View>
              <View style={styles.metaDivider} />
              <View style={styles.metaItem}>
                <Text style={[styles.metaValue, { color: Colors.success }]}>{item.successCount}</Text>
                <Text style={styles.metaLabel}>정답</Text>
              </View>
              <View style={styles.metaDivider} />
              <View style={styles.metaItem}>
                <Text style={styles.metaValue}>{item.nextReviewAt.slice(5)}</Text>
                <Text style={styles.metaLabel}>다음 복습</Text>
              </View>
            </View>

            <View style={styles.cardActions}>
              <Button
                label={completed ? '완료 취소' : '복습 완료'}
                variant={completed ? 'ghost' : 'secondary'}
                size="sm"
                onPress={() => toggleComplete(item.id)}
              />
              <Button
                label="문제 풀기"
                variant="primary"
                size="sm"
                onPress={() => router.push('/study/session')}
              />
            </View>
          </Card>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Spacing.lg,
    gap: Spacing.lg,
    paddingBottom: Spacing.xxxxl,
  },
  // 요약
  summaryCard: {
    gap: Spacing.md,
  },
  summaryLabel: {
    fontSize: FontSize.md,
    color: Colors.secondary,
    fontWeight: FontWeight.bold,
    letterSpacing: 0.5,
  },
  summaryGrid: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceElevated,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  summaryDivider: {
    width: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.xs,
  },
  summaryValue: {
    fontSize: FontSize.xxl,
    color: Colors.text,
    fontWeight: FontWeight.black,
    fontVariant: ['tabular-nums'],
  },
  summaryItemLabel: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
  },
  // 약점 분석
  weaknessCard: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  weaknessHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  weaknessTitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.extrabold,
    color: Colors.text,
  },
  weaknessSubtitle: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
  },
  weaknessRow: {
    gap: Spacing.xs,
  },
  weaknessCategoryLabel: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    fontWeight: FontWeight.semibold,
  },
  weaknessBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  weaknessBarTrack: {
    flex: 1,
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  weaknessBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  weaknessFailRate: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.extrabold,
    width: 40,
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
  weaknessNoteWrap: {
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  weaknessNote: {
    fontSize: FontSize.md,
    color: Colors.danger,
    fontWeight: FontWeight.semibold,
  },
  // 빠른 액션
  quickActions: {
    gap: Spacing.md,
  },
  // 필터
  filterRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  filterBtn: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  filterBtnActive: {
    borderColor: Colors.primary,
    backgroundColor: `${Colors.primary}18`,
  },
  filterText: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
    fontWeight: FontWeight.semibold,
  },
  filterTextActive: {
    color: Colors.text,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: Spacing.sm,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    color: Colors.text,
    fontWeight: FontWeight.extrabold,
  },
  sectionCount: {
    fontSize: FontSize.base,
    color: Colors.textMuted,
    fontWeight: FontWeight.medium,
  },
  // 복습 카드
  reviewCard: {
    gap: Spacing.md,
    padding: Spacing.lg,
  },
  reviewCardDone: {
    opacity: 0.45,
  },
  reviewTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flexWrap: 'wrap',
  },
  reviewSourceBadge: {
    marginLeft: 'auto',
  },
  reviewSourceText: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    fontWeight: FontWeight.semibold,
  },
  questionText: {
    fontSize: FontSize.base,
    color: Colors.text,
    lineHeight: 22,
    fontWeight: FontWeight.semibold,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: Colors.textMuted,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceElevated,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
  },
  metaItem: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  metaDivider: {
    width: 1,
    height: 24,
    backgroundColor: Colors.border,
  },
  metaValue: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.extrabold,
    color: Colors.text,
    fontVariant: ['tabular-nums'],
  },
  metaLabel: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
  },
  cardActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
    justifyContent: 'flex-end',
  },
});
