/**
 * app/(tabs)/index.tsx
 *
 * 홈 화면.
 * - 사용자 닉네임 + 티어 뱃지
 * - 오늘의 미션 카드
 * - 빠른 통계 (연속 학습일, 보유 카드, 배틀 승률)
 * - 최근 획득 스킬카드 미리보기
 * - 주요 액션 버튼
 *
 * TODO: MOCK_USER, MOCK_CARDS를 실제 API 호출 (useUser, useCards hooks)로 교체.
 */

import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/colors';
import { MOCK_USER } from '@/constants/mock-user';
import { MOCK_CARDS, sortCardsByDate } from '@/constants/mock-cards';
import { DailyMission } from '@/components/home/DailyMission';
import { QuickStats } from '@/components/home/QuickStats';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

const RECENT_CARDS = sortCardsByDate(MOCK_CARDS).slice(0, 3);

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* 헤더: 유저 정보 */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <Text style={styles.greeting}>안녕하세요 👋</Text>
          <Text style={styles.nickname}>{MOCK_USER.nickname}</Text>
          <View style={styles.tierRow}>
            <Badge variant="tier" value={MOCK_USER.tier} />
            <Text style={styles.tierPoints}>{MOCK_USER.tierPoints.toLocaleString()} BP</Text>
          </View>
        </View>
        <View style={styles.avatarArea}>
          <Text style={styles.avatarEmoji}>🧙</Text>
          <Text style={styles.rankText}>#{MOCK_USER.rank}</Text>
        </View>
      </View>

      {/* 오늘의 미션 */}
      <DailyMission
        target={MOCK_USER.dailyMission.target}
        completed={MOCK_USER.dailyMission.completed}
      />

      {/* 빠른 통계 */}
      <QuickStats
        consecutiveDays={MOCK_USER.consecutiveDays}
        totalCards={MOCK_USER.totalCards}
        battleWinRate={MOCK_USER.battleWinRate}
      />

      {/* 액션 버튼 */}
      <View style={styles.actions}>
        <Button
          label="📚  지금 학습하기"
          variant="primary"
          size="lg"
          fullWidth
          onPress={() => router.push('/(tabs)/study')}
        />
        <Button
          label="⚔️  배틀 신청"
          variant="secondary"
          size="lg"
          fullWidth
          onPress={() => router.push('/(tabs)/battle')}
        />
      </View>

      {/* 최근 획득 스킬카드 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>최근 획득한 카드</Text>
        {RECENT_CARDS.map((card) => (
          <Card key={card.id} style={styles.recentCardRow}>
            <View style={styles.recentCardInner}>
              <Text style={styles.recentCardEmoji}>{card.emoji}</Text>
              <View style={styles.recentCardInfo}>
                <Text style={styles.recentCardName}>{card.name}</Text>
                <Text style={styles.recentCardMeta}>
                  Lv.{card.level} · 숙련도 {card.masteryRate}% · {card.acquiredAt}
                </Text>
              </View>
              <Badge variant="level" value={card.level} />
            </View>
          </Card>
        ))}
      </View>

      {/* 복습 큐 알림 */}
      <Card variant="danger" style={styles.reviewAlert}>
        <Text style={styles.reviewAlertIcon}>🔁</Text>
        <View style={styles.reviewAlertText}>
          <Text style={styles.reviewAlertTitle}>복습 3개 긴급 대기 중</Text>
          <Text style={styles.reviewAlertSub}>배틀에서 틀린 문제 포함</Text>
        </View>
        <Button
          label="복습하기"
          variant="danger"
          size="sm"
          onPress={() => router.push('/review')}
        />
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
    gap: 14,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 8,
  },
  userInfo: {
    gap: 4,
    flex: 1,
  },
  greeting: {
    fontSize: 13,
    color: Colors.textMuted,
  },
  nickname: {
    fontSize: 26,
    fontWeight: '900',
    color: Colors.text,
  },
  tierRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  tierPoints: {
    fontSize: 13,
    color: Colors.accent,
    fontWeight: '700',
  },
  avatarArea: {
    alignItems: 'center',
    gap: 4,
  },
  avatarEmoji: {
    fontSize: 48,
  },
  rankText: {
    fontSize: 12,
    color: Colors.textMuted,
    fontWeight: '700',
  },
  actions: {
    gap: 10,
  },
  section: {
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 2,
  },
  recentCardRow: {
    padding: 12,
  },
  recentCardInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  recentCardEmoji: {
    fontSize: 28,
  },
  recentCardInfo: {
    flex: 1,
  },
  recentCardName: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.text,
  },
  recentCardMeta: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
  reviewAlert: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
  },
  reviewAlertIcon: {
    fontSize: 24,
  },
  reviewAlertText: {
    flex: 1,
  },
  reviewAlertTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.danger,
  },
  reviewAlertSub: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
});
