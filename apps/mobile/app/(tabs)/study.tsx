/**
 * app/(tabs)/study.tsx
 *
 * 학습 화면.
 * - 카테고리별 진행률 목록
 * - 오늘의 추천 학습 섹션
 * - 복습 필요 섹션
 * - "학습 시작" → study/session 이동
 *
 * TODO: 카테고리 진행률, 추천 학습을 실제 API (useStudyProgress, useRecommendations)로 교체.
 */

import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/colors';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { MOCK_REVIEW_ITEMS } from '@/constants/mock-review';

interface CategoryItem {
  id: string;
  label: string;
  emoji: string;
  progress: number; // 0-100
  total: number;
  completed: number;
}

const CATEGORIES: CategoryItem[] = [
  { id: 'vocabulary', label: '영어 어휘', emoji: '📖', progress: 72, total: 200, completed: 144 },
  { id: 'grammar', label: '영어 문법', emoji: '✏️', progress: 45, total: 150, completed: 68 },
  { id: 'reading', label: '영어 독해', emoji: '📝', progress: 30, total: 80, completed: 24 },
  { id: 'business', label: '비즈니스 영어', emoji: '💼', progress: 55, total: 100, completed: 55 },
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
      {/* 오늘의 추천 학습 */}
      <Card variant="highlight" style={styles.recommendedSection}>
        <Text style={styles.recommendedLabel}>✨ 오늘의 추천 학습</Text>
        <Text style={styles.recommendedTitle}>영어 어휘 심화</Text>
        <Text style={styles.recommendedSub}>
          최근 배틀 패턴 분석 결과, 고급 어휘가 취약합니다.
        </Text>
        <Button
          label="학습 시작하기"
          variant="primary"
          size="md"
          fullWidth
          style={{ marginTop: 4 }}
          onPress={() => router.push('/study/session')}
        />
      </Card>

      {/* 복습 필요 알림 */}
      {URGENT_REVIEW_COUNT > 0 && (
        <TouchableOpacity
          style={styles.reviewBanner}
          onPress={() => router.push('/review')}
          activeOpacity={0.8}
        >
          <Text style={styles.reviewBannerIcon}>🔴</Text>
          <View style={styles.reviewBannerText}>
            <Text style={styles.reviewBannerTitle}>
              긴급 복습 {URGENT_REVIEW_COUNT}개 대기 중
            </Text>
            <Text style={styles.reviewBannerSub}>탭하여 복습 큐로 이동</Text>
          </View>
          <Text style={styles.reviewBannerArrow}>›</Text>
        </TouchableOpacity>
      )}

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
              <Text style={styles.categoryEmoji}>{cat.emoji}</Text>
              <View style={styles.categoryInfo}>
                <Text style={styles.categoryLabel}>{cat.label}</Text>
                <Text style={styles.categoryStats}>
                  {cat.completed}/{cat.total} 완료
                </Text>
              </View>
              <Text style={styles.categoryPercent}>{cat.progress}%</Text>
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
        <Text style={styles.tipTitle}>💡 학습 팁</Text>
        <Text style={styles.tipText}>
          짧은 세션을 매일 반복하는 것이 한 번에 많이 공부하는 것보다 효과적입니다.
          오늘 10분만 투자해보세요!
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
    padding: 16,
    gap: 12,
    paddingBottom: 32,
  },
  recommendedSection: {
    gap: 8,
  },
  recommendedLabel: {
    fontSize: 12,
    color: Colors.secondary,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  recommendedTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: Colors.text,
  },
  recommendedSub: {
    fontSize: 13,
    color: Colors.textMuted,
    lineHeight: 19,
  },
  reviewBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${Colors.danger}18`,
    borderWidth: 1,
    borderColor: Colors.danger,
    borderRadius: 12,
    padding: 14,
    gap: 10,
  },
  reviewBannerIcon: {
    fontSize: 20,
  },
  reviewBannerText: {
    flex: 1,
  },
  reviewBannerTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.danger,
  },
  reviewBannerSub: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
  reviewBannerArrow: {
    fontSize: 22,
    color: Colors.danger,
    fontWeight: '300',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.text,
    marginTop: 4,
  },
  categoryCard: {
    padding: 14,
    gap: 10,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  categoryEmoji: {
    fontSize: 26,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text,
  },
  categoryStats: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
  categoryPercent: {
    fontSize: 18,
    fontWeight: '900',
    color: Colors.primary,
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
  tipCard: {
    padding: 14,
    gap: 8,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.accent,
  },
  tipText: {
    fontSize: 13,
    color: Colors.textMuted,
    lineHeight: 19,
  },
});
