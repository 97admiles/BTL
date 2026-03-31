/**
 * app/(tabs)/profile.tsx
 *
 * 마이/프로필 화면.
 * - 프로필 헤더 (아바타, 닉네임, 티어)
 * - 학습 통계 / 배틀 통계
 * - 랭킹 순위
 * - 최근 학습 활동 히스토리
 *
 * TODO: MOCK_USER를 실제 API (useProfile)로 교체.
 */

import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/colors';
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
      <Text style={statStyles.icon}>{icon}</Text>
      <Text style={[statStyles.value, { color }]}>{value}</Text>
      <Text style={statStyles.label}>{label}</Text>
    </View>
  );
}

const statStyles = StyleSheet.create({
  item: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    paddingVertical: 12,
  },
  icon: { fontSize: 22 },
  value: {
    fontSize: 18,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  label: {
    fontSize: 11,
    color: Colors.textMuted,
    textAlign: 'center',
  },
});

const ACTIVITY_WEEK_LABEL = ['월', '화', '수', '목', '금', '토', '일'];

export default function ProfileScreen() {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* 프로필 헤더 */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarWrapper}>
          <Text style={styles.avatar}>🧙</Text>
        </View>
        <Text style={styles.nickname}>{MOCK_USER.nickname}</Text>
        <View style={styles.tierRow}>
          <Badge variant="tier" value={MOCK_USER.tier} />
          <Text style={styles.tierPoints}>{MOCK_USER.tierPoints.toLocaleString()} BP</Text>
        </View>
        <View style={styles.rankRow}>
          <Text style={styles.rankLabel}>전체 랭킹</Text>
          <Text style={styles.rankValue}>#{MOCK_USER.rank}</Text>
        </View>
      </View>

      {/* 학습 통계 */}
      <Card style={{ padding: 0 }}>
        <Text style={styles.cardTitle}>학습 통계</Text>
        <View style={styles.statsRow}>
          <StatBlock
            icon="⏱️"
            value={`${Math.floor(MOCK_USER.totalStudyMinutes / 60)}h`}
            label="총 학습 시간"
            color={Colors.secondary}
          />
          <View style={styles.statDivider} />
          <StatBlock
            icon="📝"
            value={MOCK_USER.totalQuestions.toString()}
            label="총 문제 수"
            color={Colors.text}
          />
          <View style={styles.statDivider} />
          <StatBlock
            icon="✅"
            value={`${MOCK_USER.correctRate}%`}
            label="정답률"
            color={Colors.success}
          />
        </View>
      </Card>

      {/* 배틀 통계 */}
      <Card style={{ padding: 0 }}>
        <Text style={styles.cardTitle}>배틀 통계</Text>
        <View style={styles.statsRow}>
          <StatBlock
            icon="⚔️"
            value={MOCK_USER.totalBattles.toString()}
            label="총 배틀 수"
          />
          <View style={styles.statDivider} />
          <StatBlock
            icon="🏆"
            value={MOCK_USER.wins.toString()}
            label="승"
            color={Colors.success}
          />
          <View style={styles.statDivider} />
          <StatBlock
            icon="💀"
            value={MOCK_USER.losses.toString()}
            label="패"
            color={Colors.danger}
          />
          <View style={styles.statDivider} />
          <StatBlock
            icon="📊"
            value={`${MOCK_USER.battleWinRate}%`}
            label="승률"
            color={Colors.accent}
          />
        </View>
      </Card>

      {/* 연속 학습일 */}
      <Card variant="highlight" style={styles.streakCard}>
        <Text style={styles.streakEmoji}>🔥</Text>
        <View style={styles.streakInfo}>
          <Text style={styles.streakValue}>{MOCK_USER.consecutiveDays}일</Text>
          <Text style={styles.streakLabel}>연속 학습 중</Text>
        </View>
        <Text style={styles.streakMessage}>오늘도 학습하면 {MOCK_USER.consecutiveDays + 1}일째!</Text>
      </Card>

      {/* 최근 활동 히스토리 */}
      <Text style={styles.sectionTitle}>최근 학습 기록</Text>
      {MOCK_USER.recentActivity.map((activity) => (
        <Card key={activity.date} style={styles.activityCard}>
          <View style={styles.activityRow}>
            <Text style={styles.activityDate}>{activity.date}</Text>
            <Text style={styles.activityQuestions}>{activity.questions}문제</Text>
            <View style={styles.activityRateWrapper}>
              <Text
                style={[
                  styles.activityRate,
                  activity.correctRate >= 80
                    ? { color: Colors.success }
                    : activity.correctRate >= 60
                    ? { color: Colors.accent }
                    : { color: Colors.danger },
                ]}
              >
                {activity.correctRate}%
              </Text>
            </View>
          </View>
          {/* 간단한 진행 바 */}
          <View style={styles.activityBar}>
            <View
              style={[
                styles.activityBarFill,
                { width: `${activity.correctRate}%` },
                activity.correctRate >= 80 && { backgroundColor: Colors.success },
                activity.correctRate < 60 && { backgroundColor: Colors.danger },
              ]}
            />
          </View>
        </Card>
      ))}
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
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 20,
    gap: 8,
  },
  avatarWrapper: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: Colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.primary,
    marginBottom: 4,
  },
  avatar: {
    fontSize: 48,
  },
  nickname: {
    fontSize: 24,
    fontWeight: '900',
    color: Colors.text,
  },
  tierRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  tierPoints: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.accent,
  },
  rankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  rankLabel: {
    fontSize: 13,
    color: Colors.textMuted,
  },
  rankValue: {
    fontSize: 18,
    fontWeight: '900',
    color: Colors.secondary,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textMuted,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 4,
    letterSpacing: 0.5,
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  statDivider: {
    width: 1,
    backgroundColor: Colors.border,
    marginVertical: 8,
  },
  streakCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
  },
  streakEmoji: {
    fontSize: 32,
  },
  streakInfo: {
    gap: 2,
  },
  streakValue: {
    fontSize: 22,
    fontWeight: '900',
    color: Colors.accent,
  },
  streakLabel: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  streakMessage: {
    flex: 1,
    fontSize: 12,
    color: Colors.text,
    textAlign: 'right',
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.text,
    marginTop: 4,
  },
  activityCard: {
    padding: 12,
    gap: 8,
  },
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  activityDate: {
    fontSize: 13,
    color: Colors.textMuted,
    flex: 1,
  },
  activityQuestions: {
    fontSize: 13,
    color: Colors.text,
    fontWeight: '600',
    marginRight: 12,
  },
  activityRateWrapper: {
    width: 44,
    alignItems: 'flex-end',
  },
  activityRate: {
    fontSize: 14,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  activityBar: {
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    overflow: 'hidden',
  },
  activityBarFill: {
    height: '100%',
    borderRadius: 2,
    backgroundColor: Colors.accent,
  },
});
