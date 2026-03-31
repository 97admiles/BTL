/**
 * app/(tabs)/battle.tsx
 *
 * 배틀 화면.
 * - 진행 중인 배틀 목록 (나의 턴 / 상대 턴 구분)
 * - 배틀 신청 버튼
 * - 최근 배틀 결과 (승/패 기록)
 *
 * TODO: MOCK_ACTIVE_BATTLES, MOCK_COMPLETED_BATTLES를 실제 API (useBattles)로 교체.
 * TODO: 배틀 신청은 매칭 서버 연동 필요.
 */

import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/colors';
import { MOCK_ACTIVE_BATTLES, MOCK_COMPLETED_BATTLES } from '@/constants/mock-battles';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function BattleScreen() {
  const router = useRouter();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* 배틀 신청 배너 */}
      <Card variant="highlight" style={styles.newBattleBanner}>
        <Text style={styles.bannerEmoji}>⚔️</Text>
        <View style={styles.bannerText}>
          <Text style={styles.bannerTitle}>새 배틀 시작</Text>
          <Text style={styles.bannerSub}>비슷한 티어의 상대와 매칭됩니다</Text>
        </View>
        <Button
          label="신청"
          variant="primary"
          size="sm"
          onPress={() => router.push('/battle/arena')}
        />
      </Card>

      {/* 진행 중인 배틀 */}
      <Text style={styles.sectionTitle}>진행 중인 배틀</Text>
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
                <Text style={styles.opponentEmoji}>{opponent.emoji}</Text>
                <View style={styles.battleInfo}>
                  <Text style={styles.opponentName}>{opponent.nickname}</Text>
                  <Text style={styles.battleMeta}>
                    {opponent.tier} · 라운드 {battle.currentRound}/{battle.maxRounds}
                  </Text>
                </View>
                <View style={[styles.turnBadge, isMyTurn ? styles.myTurnBadge : styles.opponentTurnBadge]}>
                  <Text style={styles.turnBadgeText}>
                    {isMyTurn ? '내 턴' : '상대 턴'}
                  </Text>
                </View>
              </View>

              {/* HP 미리보기 */}
              <View style={styles.hpPreview}>
                <View style={styles.hpItem}>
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
                  <Text style={styles.hpNum}>{battle.defender.hp}</Text>
                </View>
                <Text style={styles.hpVs}>VS</Text>
                <View style={styles.hpItem}>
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
                  <Text style={styles.hpNum}>{battle.challenger.hp}</Text>
                </View>
              </View>

              {isMyTurn && (
                <Text style={styles.turnPrompt}>탭하여 공격 선택 →</Text>
              )}
            </Card>
          </TouchableOpacity>
        );
      })}

      {/* 최근 배틀 결과 */}
      <Text style={styles.sectionTitle}>최근 배틀 기록</Text>
      {MOCK_COMPLETED_BATTLES.map((battle) => (
        <Card key={battle.id} style={styles.completedBattleCard}>
          <View style={styles.completedRow}>
            <View style={[styles.resultBadge, battle.result === 'win' ? styles.winBadge : styles.lossBadge]}>
              <Text style={styles.resultText}>{battle.result === 'win' ? 'WIN' : 'LOSE'}</Text>
            </View>
            <View style={styles.completedInfo}>
              <Text style={styles.completedOpponent}>
                vs {battle.opponentNickname} ({battle.opponentTier})
              </Text>
              <Text style={styles.completedMeta}>
                {battle.myScore}:{battle.opponentScore} · {battle.completedAt.slice(0, 10)}
              </Text>
            </View>
            {battle.reviewCardsAdded > 0 && (
              <Text style={styles.reviewAdded}>
                🔁 +{battle.reviewCardsAdded}
              </Text>
            )}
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
  newBattleBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 16,
  },
  bannerEmoji: {
    fontSize: 28,
  },
  bannerText: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.text,
  },
  bannerSub: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.text,
    marginTop: 4,
  },
  activeBattleCard: {
    padding: 14,
    gap: 10,
  },
  battleCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  opponentEmoji: {
    fontSize: 32,
  },
  battleInfo: {
    flex: 1,
  },
  opponentName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
  battleMeta: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
  turnBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  myTurnBadge: {
    backgroundColor: `${Colors.primary}33`,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  opponentTurnBadge: {
    backgroundColor: Colors.border,
  },
  turnBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.text,
  },
  hpPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  hpItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  hpLabel: {
    fontSize: 11,
    color: Colors.textMuted,
    width: 20,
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
    fontSize: 11,
    color: Colors.text,
    width: 24,
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
  hpVs: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.textMuted,
    width: 24,
    textAlign: 'center',
  },
  turnPrompt: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '600',
    textAlign: 'right',
  },
  completedBattleCard: {
    padding: 12,
  },
  completedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  resultBadge: {
    width: 52,
    paddingVertical: 5,
    borderRadius: 8,
    alignItems: 'center',
  },
  winBadge: {
    backgroundColor: `${Colors.success}33`,
  },
  lossBadge: {
    backgroundColor: `${Colors.danger}33`,
  },
  resultText: {
    fontSize: 12,
    fontWeight: '900',
    color: Colors.text,
    letterSpacing: 1,
  },
  completedInfo: {
    flex: 1,
  },
  completedOpponent: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.text,
  },
  completedMeta: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
  reviewAdded: {
    fontSize: 12,
    color: Colors.secondary,
    fontWeight: '700',
  },
});
