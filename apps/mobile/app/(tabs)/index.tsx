/**
 * app/(tabs)/index.tsx
 *
 * 홈 화면 — 프리미엄 에듀테크 무드.
 * 시선 흐름: 헤더 → 히어로 카드(미션+CTA) → 핵심 지표 → 보조 CTA → 복습 알림 → 최근 카드
 *
 * TODO: MOCK_USER, MOCK_CARDS를 실제 API 호출 (useUser, useCards hooks)로 교체.
 */

import React, { useRef } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '@/constants/colors';
import { Spacing, BorderRadius, FontSize, FontWeight, Shadow } from '@/constants/design-tokens';
import { MOCK_USER } from '@/constants/mock-user';
import { MOCK_CARDS, sortCardsByDate } from '@/constants/mock-cards';
import { MOCK_REVIEW_ITEMS, sortReviewByPriority } from '@/constants/mock-review';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

const RECENT_CARDS = sortCardsByDate(MOCK_CARDS).slice(0, 4);
const URGENT_REVIEWS = sortReviewByPriority(MOCK_REVIEW_ITEMS).filter(
  (item) => item.priority === 'urgent',
);

const { width: SCREEN_W } = Dimensions.get('window');

// ─── 헤더 ───────────────────────────────────────────────
function Header() {
  return (
    <View style={headerStyles.container}>
      <View>
        <Text style={headerStyles.brand}>BattleLearn</Text>
      </View>
      <View style={headerStyles.right}>
        <View style={headerStyles.rankPill}>
          <Text style={headerStyles.rankText}>🥇 {MOCK_USER.tier}</Text>
        </View>
        <View style={headerStyles.avatar}>
          <Text style={headerStyles.avatarEmoji}>🧙</Text>
        </View>
      </View>
    </View>
  );
}

const headerStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.lg,
  },
  brand: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.extrabold,
    color: Colors.text,
    letterSpacing: -0.5,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  rankPill: {
    backgroundColor: `${Colors.accent}14`,
    borderWidth: 1,
    borderColor: `${Colors.accent}30`,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 1,
  },
  rankText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.accent,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceElevated,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: {
    fontSize: 22,
  },
});

// ─── 히어로 카드 (미션 + CTA) ──────────────────────────
function HeroCard({ onStudy }: { onStudy: () => void }) {
  const { target, completed } = MOCK_USER.dailyMission;
  const progress = Math.min(completed / target, 1);
  const remaining = Math.max(target - completed, 0);

  return (
    <View style={heroStyles.card}>
      <View style={heroStyles.glassOverlay} />
      <View style={heroStyles.content}>
        <Text style={heroStyles.greeting}>
          안녕하세요, {MOCK_USER.nickname}
        </Text>

        <View style={heroStyles.missionRow}>
          <View style={heroStyles.missionInfo}>
            <Text style={heroStyles.missionLabel}>오늘의 미션</Text>
            <Text style={heroStyles.missionCount}>
              {completed}
              <Text style={heroStyles.missionCountTotal}>/{target}</Text>
            </Text>
          </View>
          <Text style={heroStyles.percentage}>{Math.round(progress * 100)}%</Text>
        </View>

        <View style={heroStyles.progressTrack}>
          <Animated.View
            style={[heroStyles.progressFill, { width: `${progress * 100}%` }]}
          />
        </View>

        <View style={heroStyles.footer}>
          <Text style={heroStyles.remaining}>
            {remaining > 0 ? `${remaining}문제 남음` : '오늘 미션 완료!'}
          </Text>
          <TouchableOpacity style={heroStyles.ctaButton} onPress={onStudy} activeOpacity={0.7}>
            <Text style={heroStyles.ctaText}>학습 시작</Text>
            <Text style={heroStyles.ctaArrow}>→</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const heroStyles = StyleSheet.create({
  card: {
    marginHorizontal: Spacing.xl,
    borderRadius: BorderRadius.xl,
    backgroundColor: Colors.surfaceLight,
    borderWidth: 1,
    borderColor: Colors.glassBorder as string,
    overflow: 'hidden',
    position: 'relative',
    ...Shadow.md,
  },
  glassOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.glass as string,
  },
  content: {
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  greeting: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.extrabold,
    color: Colors.text,
    letterSpacing: -0.3,
  },
  missionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  missionInfo: {
    gap: Spacing.xs,
  },
  missionLabel: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    color: Colors.textMuted,
  },
  missionCount: {
    fontSize: FontSize.xxxl,
    fontWeight: FontWeight.black,
    color: Colors.text,
    fontVariant: ['tabular-nums'],
  },
  missionCountTotal: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semibold,
    color: Colors.textMuted,
  },
  percentage: {
    fontSize: FontSize.display,
    fontWeight: FontWeight.black,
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
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  remaining: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
    fontWeight: FontWeight.medium,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.sm + 2,
    borderRadius: BorderRadius.md,
  },
  ctaText: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  ctaArrow: {
    fontSize: FontSize.base,
    color: Colors.text,
    fontWeight: FontWeight.bold,
  },
});

// ─── 핵심 지표 ──────────────────────────────────────────
interface StatCardData {
  icon: string;
  value: string;
  label: string;
  color: string;
  tint: string;
}

const STATS: StatCardData[] = [
  {
    icon: '🔥',
    value: `${MOCK_USER.consecutiveDays}`,
    label: '연속 학습',
    color: Colors.accent,
    tint: `${Colors.accent}08`,
  },
  {
    icon: '🃏',
    value: `${MOCK_USER.totalCards}`,
    label: '보유 카드',
    color: Colors.secondary,
    tint: `${Colors.secondary}08`,
  },
  {
    icon: '⚔️',
    value: `${MOCK_USER.battleWinRate}%`,
    label: '배틀 승률',
    color: Colors.primary,
    tint: `${Colors.primary}08`,
  },
];

function StatsRow() {
  return (
    <View style={statsStyles.row}>
      {STATS.map((stat) => (
        <View
          key={stat.label}
          style={[statsStyles.card, { backgroundColor: stat.tint }]}
        >
          <Text style={statsStyles.icon}>{stat.icon}</Text>
          <Text style={[statsStyles.value, { color: stat.color }]}>{stat.value}</Text>
          <Text style={statsStyles.label}>{stat.label}</Text>
        </View>
      ))}
    </View>
  );
}

const statsStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.xl,
    gap: Spacing.md,
  },
  card: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.glassBorder as string,
    gap: Spacing.xs,
  },
  icon: {
    fontSize: 16,
  },
  value: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.black,
    fontVariant: ['tabular-nums'],
  },
  label: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.medium,
    color: Colors.textMuted,
  },
});

// ─── 복습 알림 ──────────────────────────────────────────
function ReviewAlert({ count, onPress }: { count: number; onPress: () => void }) {
  if (count === 0) return null;

  return (
    <TouchableOpacity
      style={alertStyles.container}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <View style={alertStyles.bar} />
      <View style={alertStyles.content}>
        <View style={alertStyles.header}>
          <Text style={alertStyles.title}>복습 필요 {count}개</Text>
          <Text style={alertStyles.arrow}>›</Text>
        </View>
        <Text style={alertStyles.subtitle}>
          배틀에서 놓친 문제 포함 · 탭하여 이동
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const alertStyles = StyleSheet.create({
  container: {
    marginHorizontal: Spacing.xl,
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: `${Colors.accent}20`,
    overflow: 'hidden',
  },
  bar: {
    width: 3,
    backgroundColor: Colors.accent,
  },
  content: {
    flex: 1,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    gap: Spacing.xs,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  arrow: {
    fontSize: FontSize.xxl,
    color: Colors.textMuted,
    fontWeight: FontWeight.regular,
  },
  subtitle: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
  },
});

// ─── 최근 카드 ──────────────────────────────────────────
function RecentCardsSection({ onSeeAll }: { onSeeAll: () => void }) {
  return (
    <View style={recentStyles.section}>
      <View style={recentStyles.sectionHeader}>
        <Text style={recentStyles.sectionTitle}>최근 획득 카드</Text>
        <TouchableOpacity onPress={onSeeAll}>
          <Text style={recentStyles.sectionLink}>전체 보기 ›</Text>
        </TouchableOpacity>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={recentStyles.scrollContent}
      >
        {RECENT_CARDS.map((card) => {
          const levelColors = ['', Colors.textMuted, Colors.secondary, Colors.primary, Colors.accent, Colors.accent];
          const borderColor = levelColors[card.level] ?? Colors.border;

          return (
            <View key={card.id} style={[recentStyles.card, { borderColor: `${borderColor}30` }]}>
              <View style={[recentStyles.cardArt, { backgroundColor: `${borderColor}10` }]}>
                <Text style={recentStyles.cardEmoji}>{card.emoji}</Text>
              </View>
              <View style={recentStyles.cardInfo}>
                <Text style={recentStyles.cardName} numberOfLines={1}>{card.name}</Text>
                <Text style={[recentStyles.cardLevel, { color: borderColor }]}>
                  Lv.{card.level}
                </Text>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const CARD_WIDTH = (SCREEN_W - Spacing.xl * 2 - Spacing.md * 3) / 3.5;

const recentStyles = StyleSheet.create({
  section: {
    gap: Spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  sectionLink: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
    fontWeight: FontWeight.medium,
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.md,
  },
  card: {
    width: CARD_WIDTH,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    overflow: 'hidden',
  },
  cardArt: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
  },
  cardEmoji: {
    fontSize: 30,
  },
  cardInfo: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: 2,
  },
  cardName: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  cardLevel: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
  },
});

// ─── 홈 화면 ────────────────────────────────────────────
export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={[styles.scroll, { paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Header />

      <HeroCard onStudy={() => router.push('/(tabs)/study')} />

      <StatsRow />

      <View style={styles.ctaSection}>
        <Button
          label="지금 학습하기"
          variant="primary"
          size="lg"
          fullWidth
          icon="📖"
          onPress={() => router.push('/(tabs)/study')}
        />
        <Button
          label="배틀 신청하기"
          variant="ghost"
          size="lg"
          fullWidth
          icon="⚔️"
          onPress={() => router.push('/(tabs)/battle')}
        />
      </View>

      <ReviewAlert
        count={URGENT_REVIEWS.length}
        onPress={() => router.push('/review')}
      />

      <RecentCardsSection onSeeAll={() => router.push('/(tabs)/cards')} />

      <View style={{ height: Spacing.xxxl }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    gap: Spacing.xl,
    paddingBottom: Spacing.xxxl,
  },
  ctaSection: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm + 2,
  },
});
