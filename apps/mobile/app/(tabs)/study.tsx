/**
 * app/(tabs)/study.tsx
 *
 * 학습 화면.
 * - 오늘의 추천 학습 (AI 분석 기반 설명 포함)
 * - 카테고리별 진행률 목록
 * - 긴급 복습 항목 알림
 * - 세션 타입 선택 (빠른 5문항 / 집중 10문항 / 복습 모드)
 *
 * TODO: 카테고리 진행률, 추천 학습을 실제 API (useStudyProgress, useRecommendations)로 교체.
 */

import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/colors';
import { Spacing, BorderRadius, FontSize, FontWeight } from '@/constants/design-tokens';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { MOCK_REVIEW_ITEMS } from '@/constants/mock-review';

interface CategoryItem {
  id: string;
  label: string;
  emoji: string;
  progress: number;
  total: number;
  completed: number;
  pendingReview: number;
}

const CATEGORIES: CategoryItem[] = [
  { id: 'vocabulary', label: '영어 어휘', emoji: '📖', progress: 72, total: 200, completed: 144, pendingReview: 3 },
  { id: 'grammar', label: '영어 문법', emoji: '✏️', progress: 45, total: 150, completed: 68, pendingReview: 5 },
  { id: 'reading', label: '영어 독해', emoji: '📝', progress: 30, total: 80, completed: 24, pendingReview: 0 },
  { id: 'business', label: '비즈니스 영어', emoji: '💼', progress: 55, total: 100, completed: 55, pendingReview: 2 },
];

interface SessionType {
  id: string;
  label: string;
  description: string;
  questionCount: number;
  estimatedMinutes: number;
  emoji: string;
  accentColor: string;
}

const SESSION_TYPES: SessionType[] = [
  {
    id: 'quick',
    label: '빠른 학습',
    description: '핵심 문제 5개 · 짧은 집중',
    questionCount: 5,
    estimatedMinutes: 3,
    emoji: '⚡',
    accentColor: Colors.accent,
  },
  {
    id: 'focus',
    label: '집중 학습',
    description: '심화 문제 10개 · 카드 획득 2배',
    questionCount: 10,
    estimatedMinutes: 8,
    emoji: '🎯',
    accentColor: Colors.primary,
  },
];

const URGENT_REVIEW_COUNT = MOCK_REVIEW_ITEMS.filter((item) => item.priority === 'urgent').length;

export default function StudyScreen() {
  const router = useRouter();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* AI 추천 학습 */}
      <View style={styles.recommendedWrapper}>
        <Card variant="highlight" style={styles.recommendedSection}>
          <View style={styles.recommendedTag}>
            <View style={styles.tagDot} />
            <Text style={styles.recommendedTagText}>AI 추천</Text>
          </View>
          <Text style={styles.recommendedTitle}>영어 어휘 심화</Text>
          <Text style={styles.recommendedReason}>
            최근 배틀 분석 결과, 고급 어휘 문제 정답률이 58%로 낮습니다.
            집중 학습으로 약점을 보완하세요.
          </Text>
          <View style={styles.recommendedStats}>
            <View style={styles.recommendedStatItem}>
              <Text style={styles.recommendedStatValue}>58%</Text>
              <Text style={styles.recommendedStatLabel}>최근 정답률</Text>
            </View>
            <View style={styles.statSeparator} />
            <View style={styles.recommendedStatItem}>
              <Text style={[styles.recommendedStatValue, { color: Colors.danger }]}>3개</Text>
              <Text style={styles.recommendedStatLabel}>복습 대기</Text>
            </View>
            <View style={styles.statSeparator} />
            <View style={styles.recommendedStatItem}>
              <Text style={[styles.recommendedStatValue, { color: Colors.success }]}>+2장</Text>
              <Text style={styles.recommendedStatLabel}>예상 카드</Text>
            </View>
          </View>
          <Button
            label="추천 학습 시작"
            variant="primary"
            size="md"
            fullWidth
            onPress={() => router.push('/study/session')}
          />
        </Card>
      </View>

      {/* 복습 필요 알림 */}
      {URGENT_REVIEW_COUNT > 0 && (
        <TouchableOpacity
          style={styles.reviewBanner}
          onPress={() => router.push('/review')}
          activeOpacity={0.8}
        >
          <View style={styles.reviewBannerPulse} />
          <View style={styles.reviewIconWrap}>
            <View style={styles.reviewDot} />
          </View>
          <View style={styles.reviewBannerText}>
            <Text style={styles.reviewBannerTitle}>
              긴급 복습 {URGENT_REVIEW_COUNT}개 대기 중
            </Text>
            <Text style={styles.reviewBannerSub}>배틀에서 놓친 문제 포함 · 탭하여 이동</Text>
          </View>
          <Text style={styles.reviewBannerArrow}>›</Text>
        </TouchableOpacity>
      )}

      {/* 세션 타입 선택 */}
      <Text style={styles.sectionTitle}>학습 모드 선택</Text>
      <View style={styles.sessionTypes}>
        {SESSION_TYPES.map((type) => (
          <TouchableOpacity
            key={type.id}
            style={[styles.sessionTypeCard, { borderColor: `${type.accentColor}44` }]}
            activeOpacity={0.85}
            onPress={() => router.push('/study/session')}
          >
            <View style={[styles.sessionEmojiWrap, { backgroundColor: `${type.accentColor}18` }]}>
              <Text style={styles.sessionTypeEmoji}>{type.emoji}</Text>
            </View>
            <View style={styles.sessionTypeInfo}>
              <Text style={styles.sessionTypeLabel}>{type.label}</Text>
              <Text style={styles.sessionTypeDesc}>{type.description}</Text>
            </View>
            <View style={styles.sessionTimeBadge}>
              <Text style={[styles.sessionTypeTime, { color: type.accentColor }]}>
                {type.estimatedMinutes}분
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* 카테고리 목록 */}
      <Text style={styles.sectionTitle}>카테고리별 학습</Text>
      {CATEGORIES.map((cat) => (
        <TouchableOpacity
          key={cat.id}
          activeOpacity={0.85}
          onPress={() => router.push('/study/session')}
        >
          <Card style={styles.categoryCard}>
            <View style={styles.categoryHeader}>
              <View style={styles.categoryEmojiWrap}>
                <Text style={styles.categoryEmoji}>{cat.emoji}</Text>
              </View>
              <View style={styles.categoryInfo}>
                <View style={styles.categoryTitleRow}>
                  <Text style={styles.categoryLabel}>{cat.label}</Text>
                  {cat.pendingReview > 0 && (
                    <View style={styles.pendingBadge}>
                      <Text style={styles.pendingBadgeText}>복습 {cat.pendingReview}</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.categoryStats}>
                  {cat.completed}/{cat.total} 완료
                </Text>
              </View>
              <Text style={[
                styles.categoryPercent,
                cat.progress >= 70 ? { color: Colors.success } : { color: Colors.primary },
              ]}>
                {cat.progress}%
              </Text>
            </View>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${cat.progress}%` },
                  cat.progress >= 70 && styles.progressFillHigh,
                ]}
              />
            </View>
          </Card>
        </TouchableOpacity>
      ))}

      {/* 학습 팁 */}
      <Card style={styles.tipCard}>
        <View style={styles.tipHeader}>
          <Text style={styles.tipEmoji}>💡</Text>
          <Text style={styles.tipTitle}>오늘의 학습 팁</Text>
        </View>
        <Text style={styles.tipText}>
          짧은 세션을 매일 반복하는 분산 학습이 한 번에 몰아서 공부하는 것보다 장기 기억에 3배 효과적입니다.
          오늘 10분만 투자해보세요.
        </Text>
      </Card>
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
  // AI 추천
  recommendedWrapper: {},
  recommendedSection: {
    gap: Spacing.md,
  },
  recommendedTag: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: `${Colors.secondary}18`,
    borderWidth: 1,
    borderColor: Colors.secondary,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  tagDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.secondary,
  },
  recommendedTagText: {
    fontSize: FontSize.sm,
    color: Colors.secondary,
    fontWeight: FontWeight.bold,
    letterSpacing: 0.5,
  },
  recommendedTitle: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.black,
    color: Colors.text,
    letterSpacing: -0.5,
  },
  recommendedReason: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
    lineHeight: 20,
  },
  recommendedStats: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceElevated,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
  },
  recommendedStatItem: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  statSeparator: {
    width: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.xs,
  },
  recommendedStatValue: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.black,
    color: Colors.text,
    fontVariant: ['tabular-nums'],
  },
  recommendedStatLabel: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
  },
  // 복습 배너
  reviewBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${Colors.danger}0D`,
    borderWidth: 1,
    borderColor: `${Colors.danger}44`,
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    gap: Spacing.md,
    position: 'relative',
    overflow: 'hidden',
  },
  reviewBannerPulse: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
    backgroundColor: Colors.danger,
    borderTopLeftRadius: BorderRadius.md,
    borderBottomLeftRadius: BorderRadius.md,
  },
  reviewIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: `${Colors.danger}22`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.danger,
  },
  reviewBannerText: {
    flex: 1,
  },
  reviewBannerTitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.danger,
  },
  reviewBannerSub: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    marginTop: 2,
  },
  reviewBannerArrow: {
    fontSize: FontSize.xxl,
    color: Colors.danger,
    fontWeight: FontWeight.regular,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.extrabold,
    color: Colors.text,
    marginTop: Spacing.xs,
  },
  // 세션 타입
  sessionTypes: {
    gap: Spacing.md,
  },
  sessionTypeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  sessionEmojiWrap: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sessionTypeEmoji: {
    fontSize: 24,
  },
  sessionTypeInfo: {
    flex: 1,
    gap: 2,
  },
  sessionTypeLabel: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  sessionTypeDesc: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
  },
  sessionTimeBadge: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  sessionTypeTime: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.black,
    fontVariant: ['tabular-nums'],
  },
  // 카테고리
  categoryCard: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  categoryEmojiWrap: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryEmoji: {
    fontSize: 22,
  },
  categoryInfo: {
    flex: 1,
    gap: Spacing.xs,
  },
  categoryTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  categoryLabel: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  pendingBadge: {
    backgroundColor: `${Colors.danger}18`,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: `${Colors.danger}44`,
  },
  pendingBadgeText: {
    fontSize: FontSize.xs,
    color: Colors.danger,
    fontWeight: FontWeight.bold,
  },
  categoryStats: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
  },
  categoryPercent: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.black,
    fontVariant: ['tabular-nums'],
  },
  progressTrack: {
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
  progressFillHigh: {
    backgroundColor: Colors.success,
  },
  // 팁
  tipCard: {
    padding: Spacing.lg,
    gap: Spacing.md,
    backgroundColor: Colors.surfaceLight,
    borderColor: Colors.border,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  tipEmoji: {
    fontSize: 18,
  },
  tipTitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.accent,
  },
  tipText: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
    lineHeight: 20,
  },
});
