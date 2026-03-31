/**
 * app/(tabs)/battle.tsx
 *
 * 배틀 화면.
 * - 진행 중인 배틀 목록 (나의 턴 / 상대 턴 구분)
 * - 배틀 신청 버튼 + 매칭 안내
 * - 최근 배틀 결과 (승/패 기록 + 복습 환류 표시)
 * - 상위 랭킹 미리보기
 *
 * TODO: MOCK_ACTIVE_BATTLES, MOCK_COMPLETED_BATTLES를 실제 API (useBattles)로 교체.
 * TODO: 배틀 신청은 매칭 서버 연동 필요.
 */

import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/colors';
import { Spacing, BorderRadius, FontSize, FontWeight } from '@/constants/design-tokens';
import { MOCK_ACTIVE_BATTLES, MOCK_COMPLETED_BATTLES } from '@/constants/mock-battles';
import { MOCK_USER } from '@/constants/mock-user';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

const MOCK_RANKING = [
  { rank: 1, nickname: 'GrammarGuru', tier: 'MASTER' as const, winRate: 89, wins: 112 },
  { rank: 2, nickname: 'TenseDragon', tier: 'DIAMOND' as const, winRate: 84, wins: 98 },
  { rank: 3, nickname: 'VocabVictor', tier: 'PLATINUM' as const, winRate: 79, wins: 87 },
  { rank: 4, nickname: 'SyntaxSage', tier: 'PLATINUM' as const, winRate: 76, wins: 74 },
  { rank: MOCK_USER.rank, nickname: MOCK_USER.nickname, tier: MOCK_USER.tier, winRate: MOCK_USER.battleWinRate, wins: MOCK_USER.wins, isMe: true },
];

const TIER_RANK_EMOJI: Record<string, string> = {
  MASTER: '👑',
  DIAMOND: '🔷',
  PLATINUM: '💎',
  GOLD: '🥇',
  SILVER: '🥈',
  BRONZE: '🥉',
};

type TabType = 'battles' | 'ranking';

export default function BattleScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>('battles');

  const myTurnCount = MOCK_ACTIVE_BATTLES.filter((b) => b.status === 'my_turn').length;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* 배틀 통계 요약 */}
      <Card variant="highlight" style={styles.statsCard}>
        <View style={styles.statsGrid}>
          <View style={styles.statsItem}>
            <Text style={styles.statsValue}>{MOCK_USER.totalBattles}</Text>
            <Text style={styles.statsLabel}>총 배틀</Text>
          </View>
          <View style={styles.statsDivider} />
          <View style={styles.statsItem}>
            <Text style={[styles.statsValue, { color: Colors.success }]}>{MOCK_USER.wins}</Text>
            <Text style={styles.statsLabel}>승</Text>
          </View>
          <View style={styles.statsDivider} />
          <View style={styles.statsItem}>
            <Text style={[styles.statsValue, { color: Colors.danger }]}>{MOCK_USER.losses}</Text>
            <Text style={styles.statsLabel}>패</Text>
          </View>
          <View style={styles.statsDivider} />
          <View style={styles.statsItem}>
            <Text style={[styles.statsValue, { color: Colors.accent }]}>{MOCK_USER.battleWinRate}%</Text>
            <Text style={styles.statsLabel}>승률</Text>
          </View>
        </View>
      </Card>

      {/* 새 배틀 CTA */}
      <TouchableOpacity
        activeOpacity={0.88}
        onPress={() => router.push('/battle/arena')}
      >
        <View style={styles.fightButton}>
          <View style={styles.fightOverlay} />
          <Text style={styles.fightEmoji}>⚔️</Text>
          <View style={styles.fightTextArea}>
            <Text style={styles.fightTitle}>BATTLE!</Text>
            <Text style={styles.fightSub}>
              비슷한 티어 상대 자동 매칭 · 예상 대기 {'<'}1분
            </Text>
          </View>
          <View style={styles.fightArrow}>
            <Text style={styles.fightArrowText}>▶</Text>
          </View>
        </View>
      </TouchableOpacity>

      {/* 탭 전환 */}
      <View style={styles.tabRow}>
        <View style={styles.tabPill}>
          <TouchableOpacity
            style={[styles.tabBtn, activeTab === 'battles' && styles.tabBtnActive]}
            onPress={() => setActiveTab('battles')}
            activeOpacity={0.8}
          >
            <Text style={[styles.tabText, activeTab === 'battles' && styles.tabTextActive]}>
              내 배틀
            </Text>
            {myTurnCount > 0 && activeTab !== 'battles' && (
              <View style={styles.tabBadge}>
                <Text style={styles.tabBadgeText}>{myTurnCount}</Text>
              </View>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tabBtn, activeTab === 'ranking' && styles.tabBtnActive]}
            onPress={() => setActiveTab('ranking')}
            activeOpacity={0.8}
          >
            <Text style={[styles.tabText, activeTab === 'ranking' && styles.tabTextActive]}>
              랭킹
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {activeTab === 'battles' ? (
        <>
          {/* 진행 중인 배틀 */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>진행 중인 배틀</Text>
            {myTurnCount > 0 && (
              <View style={styles.myTurnCountBadge}>
                <Text style={styles.myTurnCountText}>내 턴 {myTurnCount}</Text>
              </View>
            )}
          </View>

          {MOCK_ACTIVE_BATTLES.map((battle) => {
            const isMyTurn = battle.status === 'my_turn';
            const opponent =
              battle.challenger.userId === 'user-001' ? battle.defender : battle.challenger;

            return (
              <TouchableOpacity
                key={battle.id}
                activeOpacity={0.85}
                onPress={() => router.push('/battle/arena')}
              >
                <Card
                  variant={isMyTurn ? 'highlight' : 'default'}
                  style={styles.activeBattleCard}
                >
                  <View style={styles.battleCardHeader}>
                    <View style={styles.opponentAvatar}>
                      <Text style={styles.opponentEmoji}>{opponent.emoji}</Text>
                    </View>
                    <View style={styles.battleInfo}>
                      <Text style={styles.opponentName}>{opponent.nickname}</Text>
                      <Text style={styles.battleMeta}>
                        {opponent.tier} · 라운드 {battle.currentRound}/{battle.maxRounds}
                      </Text>
                    </View>
                    <View style={[styles.turnBadge, isMyTurn ? styles.myTurnBadge : styles.opponentTurnBadge]}>
                      <Text style={[styles.turnBadgeText, isMyTurn && { color: Colors.primary }]}>
                        {isMyTurn ? '내 턴' : '대기 중'}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.hpPreview}>
                    <View style={styles.hpRow}>
                      <Text style={styles.hpLabel}>나</Text>
                      <View style={styles.hpTrack}>
                        <View
                          style={[
                            styles.hpFill,
                            {
                              width: `${(battle.defender.hp / battle.defender.maxHp) * 100}%`,
                              backgroundColor: Colors.success,
                            },
                          ]}
                        />
                      </View>
                      <Text style={[styles.hpNum, { color: Colors.success }]}>{battle.defender.hp}</Text>
                    </View>
                    <View style={styles.hpRow}>
                      <Text style={styles.hpLabel}>상대</Text>
                      <View style={styles.hpTrack}>
                        <View
                          style={[
                            styles.hpFill,
                            {
                              width: `${(battle.challenger.hp / battle.challenger.maxHp) * 100}%`,
                              backgroundColor: Colors.danger,
                            },
                          ]}
                        />
                      </View>
                      <Text style={[styles.hpNum, { color: Colors.danger }]}>{battle.challenger.hp}</Text>
                    </View>
                  </View>

                  {isMyTurn && (
                    <View style={styles.myTurnPrompt}>
                      <Text style={styles.myTurnPromptText}>탭하여 공격 선택 →</Text>
                    </View>
                  )}
                </Card>
              </TouchableOpacity>
            );
          })}

          {/* 최근 배틀 기록 */}
          <Text style={[styles.sectionTitle, { marginTop: Spacing.sm }]}>최근 배틀 기록</Text>
          {MOCK_COMPLETED_BATTLES.map((battle) => (
            <Card key={battle.id} style={styles.completedBattleCard}>
              <View style={styles.completedRow}>
                <View style={[
                  styles.resultBadge,
                  battle.result === 'win' ? styles.winBadge : styles.lossBadge,
                ]}>
                  <Text style={[
                    styles.resultText,
                    { color: battle.result === 'win' ? Colors.success : Colors.danger },
                  ]}>
                    {battle.result === 'win' ? 'WIN' : 'LOSE'}
                  </Text>
                </View>
                <View style={styles.completedInfo}>
                  <Text style={styles.completedOpponent}>
                    vs {battle.opponentNickname}
                  </Text>
                  <Text style={styles.completedMeta}>
                    {battle.myScore}:{battle.opponentScore} · {battle.completedAt.slice(0, 10)} · {battle.opponentTier}
                  </Text>
                </View>
                {battle.reviewCardsAdded > 0 && (
                  <View style={styles.reviewAddedBadge}>
                    <Text style={styles.reviewAdded}>
                      🔁 +{battle.reviewCardsAdded}
                    </Text>
                  </View>
                )}
              </View>
            </Card>
          ))}
        </>
      ) : (
        <>
          {/* 랭킹 탭 */}
          <Text style={styles.sectionTitle}>이번 시즌 랭킹</Text>
          <Card style={styles.rankingCard}>
            {MOCK_RANKING.map((player, idx) => (
              <View key={player.rank}>
                <View style={[styles.rankRow, (player as any).isMe && styles.rankRowMe]}>
                  <View style={styles.rankNumberWrap}>
                    <Text style={styles.rankNumber}>
                      {player.rank <= 3 ? ['🥇', '🥈', '🥉'][player.rank - 1] : `#${player.rank}`}
                    </Text>
                  </View>
                  <Text style={styles.rankTierEmoji}>
                    {TIER_RANK_EMOJI[player.tier] ?? ''}
                  </Text>
                  <View style={styles.rankInfo}>
                    <Text style={[styles.rankNickname, (player as any).isMe && { color: Colors.accent }]}>
                      {player.nickname}
                      {(player as any).isMe && ' (나)'}
                    </Text>
                    <Text style={styles.rankMeta}>
                      {player.tier} · {player.wins}승
                    </Text>
                  </View>
                  <Text style={[
                    styles.rankWinRate,
                    {
                      color: player.winRate >= 80
                        ? Colors.success
                        : player.winRate >= 70
                        ? Colors.accent
                        : Colors.text,
                    },
                  ]}>
                    {player.winRate}%
                  </Text>
                </View>
                {idx < MOCK_RANKING.length - 1 && <View style={styles.rankDivider} />}
              </View>
            ))}
          </Card>

          <Card style={styles.seasonInfo}>
            <View style={styles.seasonHeader}>
              <Text style={styles.seasonTitle}>시즌 3 진행 중</Text>
              <View style={styles.seasonDaysBadge}>
                <Text style={styles.seasonDaysText}>D-12</Text>
              </View>
            </View>
            <Text style={styles.seasonSub}>상위 10% 진입 시 승급</Text>
            <View style={styles.seasonProgress}>
              <View style={styles.seasonProgressFill} />
            </View>
            <Text style={styles.seasonProgressLabel}>
              현재 {MOCK_USER.tier} · 다음 티어까지 160 BP
            </Text>
          </Card>
        </>
      )}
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
  // 통계
  statsCard: {
    padding: 0,
  },
  statsGrid: {
    flexDirection: 'row',
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.md,
  },
  statsItem: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  statsValue: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.black,
    color: Colors.text,
    fontVariant: ['tabular-nums'],
  },
  statsLabel: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
  },
  statsDivider: {
    width: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.sm,
  },
  // CTA
  fightButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    gap: Spacing.md,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  fightOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.08)',
    height: '50%',
  },
  fightEmoji: {
    fontSize: 36,
  },
  fightTextArea: {
    flex: 1,
    gap: 2,
  },
  fightTitle: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.black,
    color: Colors.text,
    letterSpacing: 2,
  },
  fightSub: {
    fontSize: FontSize.sm,
    color: 'rgba(255,255,255,0.7)',
  },
  fightArrow: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fightArrowText: {
    fontSize: FontSize.lg,
    color: Colors.text,
  },
  // 탭
  tabRow: {},
  tabPill: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 3,
  },
  tabBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm + 1,
    borderRadius: BorderRadius.full,
    gap: Spacing.xs,
  },
  tabBtnActive: {
    backgroundColor: Colors.primary,
  },
  tabText: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.textMuted,
  },
  tabTextActive: {
    color: Colors.text,
  },
  tabBadge: {
    backgroundColor: Colors.danger,
    borderRadius: BorderRadius.full,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  tabBadgeText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.extrabold,
    color: Colors.text,
  },
  myTurnCountBadge: {
    backgroundColor: `${Colors.primary}22`,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  myTurnCountText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.primary,
  },
  // 진행 중 배틀
  activeBattleCard: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  battleCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  opponentAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  opponentEmoji: {
    fontSize: 28,
  },
  battleInfo: {
    flex: 1,
    gap: 2,
  },
  opponentName: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  battleMeta: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
  },
  turnBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 1,
    borderRadius: BorderRadius.full,
  },
  myTurnBadge: {
    backgroundColor: `${Colors.primary}18`,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  opponentTurnBadge: {
    backgroundColor: Colors.surfaceElevated,
  },
  turnBadgeText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.textMuted,
  },
  hpPreview: {
    gap: Spacing.sm,
    backgroundColor: Colors.surfaceElevated,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
  },
  hpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  hpLabel: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    width: 24,
    fontWeight: FontWeight.medium,
  },
  hpTrack: {
    flex: 1,
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  hpFill: {
    height: '100%',
    borderRadius: 3,
  },
  hpNum: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    width: 28,
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
  myTurnPrompt: {
    alignItems: 'flex-end',
  },
  myTurnPromptText: {
    fontSize: FontSize.md,
    color: Colors.primary,
    fontWeight: FontWeight.bold,
  },
  // 완료 배틀
  completedBattleCard: {
    padding: Spacing.md,
  },
  completedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  resultBadge: {
    width: 56,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    borderWidth: 1,
  },
  winBadge: {
    backgroundColor: `${Colors.success}15`,
    borderColor: `${Colors.success}44`,
  },
  lossBadge: {
    backgroundColor: `${Colors.danger}15`,
    borderColor: `${Colors.danger}44`,
  },
  resultText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.black,
    letterSpacing: 1,
  },
  completedInfo: {
    flex: 1,
    gap: 2,
  },
  completedOpponent: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  completedMeta: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
  },
  reviewAddedBadge: {
    backgroundColor: `${Colors.secondary}15`,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderWidth: 1,
    borderColor: `${Colors.secondary}44`,
  },
  reviewAdded: {
    fontSize: FontSize.md,
    color: Colors.secondary,
    fontWeight: FontWeight.bold,
  },
  // 랭킹
  rankingCard: {
    padding: 0,
    overflow: 'hidden',
  },
  rankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  rankRowMe: {
    backgroundColor: `${Colors.accent}0D`,
  },
  rankNumberWrap: {
    width: 32,
    alignItems: 'center',
  },
  rankNumber: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.black,
    color: Colors.text,
    fontVariant: ['tabular-nums'],
  },
  rankTierEmoji: {
    fontSize: 18,
    width: 24,
    textAlign: 'center',
  },
  rankInfo: {
    flex: 1,
    gap: 2,
  },
  rankNickname: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  rankMeta: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
  },
  rankWinRate: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.black,
    fontVariant: ['tabular-nums'],
  },
  rankDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginHorizontal: Spacing.lg,
  },
  // 시즌
  seasonInfo: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  seasonHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  seasonTitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.extrabold,
    color: Colors.text,
  },
  seasonDaysBadge: {
    backgroundColor: `${Colors.accent}22`,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderWidth: 1,
    borderColor: `${Colors.accent}44`,
  },
  seasonDaysText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.accent,
  },
  seasonSub: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
  },
  seasonProgress: {
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  seasonProgressFill: {
    height: '100%',
    width: '62%',
    backgroundColor: Colors.accent,
    borderRadius: 4,
  },
  seasonProgressLabel: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
  },
});
