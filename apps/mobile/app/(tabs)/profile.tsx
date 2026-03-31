/**
 * app/(tabs)/profile.tsx
 *
 * 마이/프로필 화면.
 * - 프로필 헤더 (아바타, 닉네임, 티어)
 * - 학습 통계 / 배틀 통계
 * - 주간 학습 히트맵 (최근 5일)
 * - 랭킹 순위
 * - 연속 학습 스트릭
 *
 * TODO: MOCK_USER를 실제 API (useProfile)로 교체.
 */

import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '@/constants/colors';
import { Spacing, BorderRadius, FontSize, FontWeight, Shadow } from '@/constants/design-tokens';
import { MOCK_USER } from '@/constants/mock-user';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

function StatBlock({
  icon,
  value,
  label,
  color = Colors.text,
}: {
  icon: string;
  value: string;
  label: string;
  color?: string;
}) {
  return (
    <View style={statStyles.item}>
      <View style={[statStyles.iconBg, { backgroundColor: `${color}15` }]}>
        <Text style={statStyles.icon}>{icon}</Text>
      </View>
      <Text style={[statStyles.value, { color }]}>{value}</Text>
      <Text style={statStyles.label}>{label}</Text>
    </View>
  );
}

const statStyles = StyleSheet.create({
  item: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
  },
  iconBg: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: { fontSize: 18 },
  value: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.black,
    fontVariant: ['tabular-nums'],
  },
  label: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    textAlign: 'center',
    fontWeight: FontWeight.medium,
  },
});

function WeeklyHeatmap() {
  const activity = MOCK_USER.recentActivity;

  function getHeatColor(correctRate: number, questions: number): string {
    if (questions === 0) return Colors.border;
    if (correctRate >= 80) return Colors.success;
    if (correctRate >= 60) return Colors.accent;
    return Colors.danger;
  }

  return (
    <View style={heatStyles.container}>
      <Text style={heatStyles.title}>최근 학습 현황</Text>
      <View style={heatStyles.grid}>
        {activity.map((day) => {
          const bgColor = getHeatColor(day.correctRate, day.questions);
          return (
            <View key={day.date} style={heatStyles.dayItem}>
              <View style={[heatStyles.dayBlock, { backgroundColor: bgColor }]}>
                <Text style={heatStyles.dayQuestions}>{day.questions}</Text>
              </View>
              <Text style={heatStyles.dayLabel}>
                {day.date.slice(5).replace('-', '/')}
              </Text>
              <Text style={heatStyles.dayRate}>{day.correctRate}%</Text>
            </View>
          );
        })}
      </View>
      <View style={heatStyles.legend}>
        <View style={heatStyles.legendItem}>
          <View style={[heatStyles.legendDot, { backgroundColor: Colors.success }]} />
          <Text style={heatStyles.legendText}>80%+</Text>
        </View>
        <View style={heatStyles.legendItem}>
          <View style={[heatStyles.legendDot, { backgroundColor: Colors.accent }]} />
          <Text style={heatStyles.legendText}>60-79%</Text>
        </View>
        <View style={heatStyles.legendItem}>
          <View style={[heatStyles.legendDot, { backgroundColor: Colors.danger }]} />
          <Text style={heatStyles.legendText}>60% 미만</Text>
        </View>
      </View>
    </View>
  );
}

const heatStyles = StyleSheet.create({
  container: {
    gap: Spacing.md,
  },
  title: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.textMuted,
    letterSpacing: 0.5,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },
  grid: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
    paddingBottom: Spacing.xs,
  },
  dayItem: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  dayBlock: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayQuestions: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.black,
    color: Colors.background,
    fontVariant: ['tabular-nums'],
  },
  dayLabel: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
  },
  dayRate: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    fontVariant: ['tabular-nums'],
  },
  legend: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    gap: Spacing.lg,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 1,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
  },
});

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const totalStudyHours = Math.floor(MOCK_USER.totalStudyMinutes / 60);
  const totalStudyMinutesRemainder = MOCK_USER.totalStudyMinutes % 60;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + Spacing.xxl }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.profileHeader}>
        <View style={styles.avatarOuter}>
          <View style={styles.avatarInner}>
            <Text style={styles.avatar}>🧙</Text>
          </View>
          <View style={styles.avatarLevelBadge}>
            <Text style={styles.avatarLevelText}>Lv.7</Text>
          </View>
        </View>

        <Text style={styles.nickname}>{MOCK_USER.nickname}</Text>

        <View style={styles.tierRow}>
          <Badge variant="tier" value={MOCK_USER.tier} />
          <Text style={styles.tierPoints}>{MOCK_USER.tierPoints.toLocaleString()} BP</Text>
        </View>

        <View style={styles.rankPill}>
          <Text style={styles.rankLabel}>전체 랭킹</Text>
          <Text style={styles.rankValue}>#{MOCK_USER.rank}</Text>
          <Text style={styles.rankLabel}>위</Text>
        </View>
      </View>

      <Card variant="accent" style={styles.streakCard}>
        <View style={styles.streakLeft}>
          <View style={styles.streakEmojiContainer}>
            <Text style={styles.streakEmoji}>🔥</Text>
          </View>
          <View style={styles.streakInfo}>
            <Text style={styles.streakValue}>{MOCK_USER.consecutiveDays}일 연속</Text>
            <Text style={styles.streakLabel}>
              오늘도 학습하면 {MOCK_USER.consecutiveDays + 1}일째!
            </Text>
          </View>
        </View>
        <View style={styles.streakDots}>
          {Array.from({ length: 7 }, (_, i) => (
            <View
              key={i}
              style={[
                styles.streakDot,
                i < Math.min(MOCK_USER.consecutiveDays, 7) && styles.streakDotActive,
              ]}
            />
          ))}
        </View>
      </Card>

      <View style={styles.sectionWrapper}>
        <Text style={styles.sectionLabel}>학습 통계</Text>
        <Card style={styles.statsCard}>
          <View style={styles.statsGrid}>
            <StatBlock
              icon="⏱️"
              value={`${totalStudyHours}h ${totalStudyMinutesRemainder}m`}
              label="총 학습 시간"
              color={Colors.secondary}
            />
            <StatBlock
              icon="📝"
              value={MOCK_USER.totalQuestions.toString()}
              label="총 문제 수"
              color={Colors.text}
            />
            <StatBlock
              icon="✅"
              value={`${MOCK_USER.correctRate}%`}
              label="정답률"
              color={Colors.success}
            />
          </View>
        </Card>
      </View>

      <View style={styles.sectionWrapper}>
        <Text style={styles.sectionLabel}>배틀 통계</Text>
        <Card style={styles.statsCard}>
          <View style={styles.battleStatsTop}>
            <View style={styles.battleMainStat}>
              <Text style={styles.battleWinRate}>{MOCK_USER.battleWinRate}%</Text>
              <Text style={styles.battleWinRateLabel}>승률</Text>
            </View>
            <View style={styles.battleRecord}>
              <View style={styles.battleRecordRow}>
                <View style={[styles.battleDot, { backgroundColor: Colors.success }]} />
                <Text style={styles.battleRecordLabel}>승</Text>
                <Text style={[styles.battleRecordValue, { color: Colors.success }]}>
                  {MOCK_USER.wins}
                </Text>
              </View>
              <View style={styles.battleRecordRow}>
                <View style={[styles.battleDot, { backgroundColor: Colors.danger }]} />
                <Text style={styles.battleRecordLabel}>패</Text>
                <Text style={[styles.battleRecordValue, { color: Colors.danger }]}>
                  {MOCK_USER.losses}
                </Text>
              </View>
              <View style={styles.battleRecordRow}>
                <View style={[styles.battleDot, { backgroundColor: Colors.textMuted }]} />
                <Text style={styles.battleRecordLabel}>총</Text>
                <Text style={styles.battleRecordValue}>
                  {MOCK_USER.totalBattles}
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.winBarTrack}>
            <View
              style={[
                styles.winBarFill,
                {
                  width: `${(MOCK_USER.wins / Math.max(MOCK_USER.totalBattles, 1)) * 100}%`,
                },
              ]}
            />
          </View>
        </Card>
      </View>

      <View style={styles.sectionWrapper}>
        <Text style={styles.sectionLabel}>주간 히트맵</Text>
        <Card style={{ padding: 0 }}>
          <WeeklyHeatmap />
        </Card>
      </View>

      <View style={styles.sectionWrapper}>
        <Text style={styles.sectionLabel}>컬렉션</Text>
        <Card style={styles.collectionCard}>
          <View style={styles.collectionRow}>
            <View style={styles.collectionIconBg}>
              <Text style={styles.collectionIcon}>🃏</Text>
            </View>
            <View style={styles.collectionInfo}>
              <Text style={styles.collectionTitle}>보유 스킬카드</Text>
              <Text style={styles.collectionMeta}>최근 획득: Root Hunter (Lv.4)</Text>
            </View>
            <View style={styles.collectionCountContainer}>
              <Text style={styles.collectionCount}>{MOCK_USER.totalCards}</Text>
              <Text style={styles.collectionUnit}>장</Text>
            </View>
          </View>
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.xl,
    paddingBottom: Spacing.xxxxl,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    gap: Spacing.sm + 2,
  },
  avatarOuter: {
    width: 104,
    height: 104,
    borderRadius: 52,
    padding: 3,
    backgroundColor: Colors.primaryLight,
    marginBottom: Spacing.sm,
    position: 'relative',
    ...Shadow.lg,
    shadowColor: Colors.primary,
  },
  avatarInner: {
    width: '100%',
    height: '100%',
    borderRadius: 49,
    backgroundColor: Colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    fontSize: 52,
  },
  avatarLevelBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: Colors.accent,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderWidth: 2.5,
    borderColor: Colors.background,
    ...Shadow.sm,
  },
  avatarLevelText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.black,
    color: Colors.background,
  },
  nickname: {
    fontSize: FontSize.xxxl,
    fontWeight: FontWeight.black,
    color: Colors.text,
    letterSpacing: -0.5,
  },
  tierRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  tierPoints: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.accent,
  },
  rankPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    backgroundColor: `${Colors.secondary}15`,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: `${Colors.secondary}30`,
    marginTop: Spacing.xs,
  },
  rankLabel: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
    fontWeight: FontWeight.medium,
  },
  rankValue: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.black,
    color: Colors.secondary,
    fontVariant: ['tabular-nums'],
  },
  sectionWrapper: {
    gap: Spacing.sm,
  },
  sectionLabel: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.textMuted,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    paddingLeft: Spacing.xs,
  },
  statsCard: {
    padding: Spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
  },
  streakCard: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  streakLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  streakEmojiContainer: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    backgroundColor: `${Colors.accent}20`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  streakEmoji: {
    fontSize: 28,
  },
  streakInfo: {
    flex: 1,
    gap: 2,
  },
  streakValue: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.black,
    color: Colors.accent,
  },
  streakLabel: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
  },
  streakDots: {
    flexDirection: 'row',
    gap: Spacing.sm,
    justifyContent: 'center',
  },
  streakDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.border,
  },
  streakDotActive: {
    backgroundColor: Colors.accent,
    ...Shadow.sm,
    shadowColor: Colors.accent,
  },
  battleStatsTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xxl,
    paddingBottom: Spacing.md,
  },
  battleMainStat: {
    alignItems: 'center',
    gap: Spacing.xs,
  },
  battleWinRate: {
    fontSize: FontSize.display,
    fontWeight: FontWeight.black,
    color: Colors.accent,
    fontVariant: ['tabular-nums'],
  },
  battleWinRateLabel: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    fontWeight: FontWeight.medium,
  },
  battleRecord: {
    flex: 1,
    gap: Spacing.sm,
  },
  battleRecordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  battleDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  battleRecordLabel: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
    width: 20,
    fontWeight: FontWeight.medium,
  },
  battleRecordValue: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    fontVariant: ['tabular-nums'],
  },
  winBarTrack: {
    height: 6,
    backgroundColor: `${Colors.danger}40`,
    borderRadius: 3,
    overflow: 'hidden',
  },
  winBarFill: {
    height: '100%',
    backgroundColor: Colors.success,
    borderRadius: 3,
  },
  collectionCard: {
    padding: Spacing.lg,
  },
  collectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  collectionIconBg: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    backgroundColor: `${Colors.secondary}15`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  collectionIcon: {
    fontSize: 26,
  },
  collectionInfo: {
    flex: 1,
    gap: 3,
  },
  collectionTitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  collectionMeta: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
  },
  collectionCountContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 2,
  },
  collectionCount: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.black,
    color: Colors.secondary,
    fontVariant: ['tabular-nums'],
  },
  collectionUnit: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
    fontWeight: FontWeight.medium,
  },
});
