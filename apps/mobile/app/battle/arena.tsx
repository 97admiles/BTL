/**
 * app/battle/arena.tsx
 *
 * JRPG 픽셀아트 스타일 배틀 화면.
 * 포켓몬/디지몬 방식 턴제 배틀:
 *   - 상단: 상대 HP 패널 + 드래곤 스프라이트
 *   - 하단: 내 HP 패널 + 위자드 스프라이트
 *   - 중간: 레트로 배틀 로그
 *   - 하단: JRPG 커맨드 메뉴 / 카드 선택 / 문제 풀기
 *
 * TODO: 실제 서비스에서는 async 배틀 엔진 API (POST /api/battles/:id/turn)로 교체.
 * TODO: 배틀 완료 시 복습 큐 자동 업데이트 API 연동.
 */

import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Animated,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/colors';
import { Spacing, FontSize } from '@/constants/design-tokens';
import { MOCK_CARDS } from '@/constants/mock-cards';
import { MOCK_ARENA_OPPONENT } from '@/constants/mock-battles';
import { MOCK_QUESTIONS } from '@/constants/mock-questions';
import { HPBar } from '@/components/battle/HPBar';
import { BattleCard } from '@/components/battle/BattleCard';
import { PixelSprite } from '@/components/battle/PixelSprite';
import { Button } from '@/components/ui/Button';
import { AnswerOptions } from '@/components/study/AnswerOptions';
import type { MockSkillCard } from '@/constants/mock-cards';
import type { MockQuestion } from '@/constants/mock-questions';

type BattlePhase =
  | 'select_card'
  | 'answer_question'
  | 'show_damage'
  | 'opponent_turn'
  | 'battle_end';

const PLAYER_CARDS = MOCK_CARDS.slice(0, 4);
const MAX_HP = 100;
const PLAYER_LEVEL = 5;
const OPPONENT_LEVEL = 7;

// 정답 시 카드 power의 20% 데미지, 오답이면 0
function calcDamage(card: MockSkillCard, isCorrect: boolean): number {
  if (!isCorrect) return 0;
  return Math.round(card.power * 0.2);
}

interface BattleLog {
  id: string;
  text: string;
  color?: string;
}

interface BattleStats {
  correct: number;
  total: number;
  damageDealt: number;
  wrong: number;
}

export default function ArenaScreen() {
  const router = useRouter();

  const [phase, setPhase] = useState<BattlePhase>('select_card');
  const [playerHp, setPlayerHp] = useState(MAX_HP);
  const [opponentHp, setOpponentHp] = useState(MAX_HP);
  const [selectedCard, setSelectedCard] = useState<MockSkillCard | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<MockQuestion | null>(null);
  const [answerIndex, setAnswerIndex] = useState<number | null>(null);
  const [round, setRound] = useState(1);
  const [stats, setStats] = useState<BattleStats>({ correct: 0, total: 0, damageDealt: 0, wrong: 0 });
  const [logs, setLogs] = useState<BattleLog[]>([
    { id: 'init', text: '배틀이 시작됩니다! 공격 카드를 선택하세요.', color: Colors.text },
  ]);
  const [damageDisplay, setDamageDisplay] = useState<{
    amount: number;
    target: 'player' | 'enemy';
  } | null>(null);

  const opponent = MOCK_ARENA_OPPONENT;

  // --- Animated values ---
  const playerAttackX = useRef(new Animated.Value(0)).current;
  const enemyAttackX = useRef(new Animated.Value(0)).current;
  const playerFlash = useRef(new Animated.Value(1)).current;
  const enemyFlash = useRef(new Animated.Value(1)).current;
  const damageOpacity = useRef(new Animated.Value(0)).current;
  const damageTranslateY = useRef(new Animated.Value(0)).current;

  const addLog = useCallback((text: string, color?: string) => {
    setLogs(prev => [...prev, { id: `log-${Date.now()}-${Math.random()}`, text, color }]);
  }, []);

  // 데미지 숫자 팝업 애니메이션
  function showDamageNumber(amount: number, target: 'player' | 'enemy') {
    setDamageDisplay({ amount, target });
    damageOpacity.setValue(0);
    damageTranslateY.setValue(0);

    Animated.parallel([
      Animated.timing(damageOpacity, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(damageTranslateY, {
        toValue: -25,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    setTimeout(() => {
      Animated.timing(damageOpacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => setDamageDisplay(null));
    }, 700);
  }

  // 플레이어 공격 애니메이션
  function animatePlayerAttack() {
    Animated.sequence([
      Animated.timing(playerAttackX, {
        toValue: 30,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(playerAttackX, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  }

  // 적 피격 플래시
  function animateEnemyHit() {
    Animated.sequence([
      Animated.timing(enemyFlash, { toValue: 0.15, duration: 80, useNativeDriver: true }),
      Animated.timing(enemyFlash, { toValue: 1, duration: 80, useNativeDriver: true }),
      Animated.timing(enemyFlash, { toValue: 0.15, duration: 80, useNativeDriver: true }),
      Animated.timing(enemyFlash, { toValue: 1, duration: 80, useNativeDriver: true }),
    ]).start();
  }

  // 적 공격 애니메이션
  function animateEnemyAttack() {
    Animated.sequence([
      Animated.timing(enemyAttackX, {
        toValue: -30,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(enemyAttackX, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  }

  // 플레이어 피격 플래시
  function animatePlayerHit() {
    Animated.sequence([
      Animated.timing(playerFlash, { toValue: 0.15, duration: 80, useNativeDriver: true }),
      Animated.timing(playerFlash, { toValue: 1, duration: 80, useNativeDriver: true }),
      Animated.timing(playerFlash, { toValue: 0.15, duration: 80, useNativeDriver: true }),
      Animated.timing(playerFlash, { toValue: 1, duration: 80, useNativeDriver: true }),
    ]).start();
  }

  function handleCardSelect(card: MockSkillCard) {
    setSelectedCard(card);
    const q = MOCK_QUESTIONS[Math.floor(Math.random() * MOCK_QUESTIONS.length)];
    setCurrentQuestion(q ?? MOCK_QUESTIONS[0]);
    setAnswerIndex(null);
    setPhase('answer_question');
    addLog(`${card.name} 카드로 공격! 문제를 풀어 데미지를 입히세요.`, Colors.accent);
  }

  function handleAnswer(index: number) {
    if (!currentQuestion || !selectedCard || answerIndex !== null) return;
    setAnswerIndex(index);

    const isCorrect = index === currentQuestion.correctIndex;
    const damage = calcDamage(selectedCard, isCorrect);

    setStats(prev => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
      damageDealt: prev.damageDealt + damage,
      wrong: prev.wrong + (isCorrect ? 0 : 1),
    }));

    if (isCorrect) {
      addLog(`정답! ${selectedCard.name}이(가) ${damage} 데미지를 입혔습니다.`, Colors.success);
    } else {
      addLog('오답... 데미지를 입히지 못했습니다. 복습 큐에 추가됩니다.', Colors.danger);
    }

    // 정답 피드백 확인 후 공격 애니메이션
    setTimeout(() => {
      animatePlayerAttack();
      if (damage > 0) {
        animateEnemyHit();
      }
      showDamageNumber(damage, 'enemy');

      setTimeout(() => {
        setOpponentHp(hp => Math.max(0, hp - damage));
        setPhase('show_damage');
      }, 500);
    }, 800);
  }

  function handleNextRound() {
    if (opponentHp <= 0) {
      addLog('승리! 훌륭한 실력입니다!', Colors.pixelYellow);
      setPhase('battle_end');
      return;
    }

    setPhase('opponent_turn');
    const opponentDamage = Math.floor(Math.random() * 11) + 10;
    addLog(`${opponent.nickname}의 반격! ${opponentDamage} 데미지를 받았습니다.`, Colors.danger);

    setTimeout(() => {
      animateEnemyAttack();
      animatePlayerHit();
      showDamageNumber(opponentDamage, 'player');

      setTimeout(() => {
        setPlayerHp(hp => {
          const newHp = Math.max(0, hp - opponentDamage);
          if (newHp <= 0) {
            setPhase('battle_end');
            addLog('패배... 하지만 이 경험이 다음 배틀을 강하게 만듭니다.', Colors.textMuted);
          } else {
            setRound(r => r + 1);
            setSelectedCard(null);
            setCurrentQuestion(null);
            setAnswerIndex(null);
            setPhase('select_card');
            addLog(`라운드 ${round + 1} 시작. 다음 공격 카드를 선택하세요.`, Colors.text);
          }
          return newHp;
        });
      }, 600);
    }, 400);
  }

  // ===== 배틀 결과 화면 =====
  if (phase === 'battle_end' || opponentHp <= 0 || playerHp <= 0) {
    const won = opponentHp <= 0 && playerHp > 0;
    const accuracy = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;

    return (
      <View style={styles.container}>
        <View style={styles.resultContainer}>
          {/* 승패 타이틀 */}
          <Text
            style={[
              styles.resultTitle,
              { color: won ? Colors.pixelYellow : Colors.pixelRed },
            ]}
          >
            {won ? '✦ VICTORY! ✦' : '✦ DEFEAT ✦'}
          </Text>

          {/* 캐릭터 */}
          <View style={styles.resultSpriteWrap}>
            <PixelSprite type="wizard" scale={2.5} animated={won} />
          </View>

          <Text style={styles.resultSub}>
            {won
              ? '훌륭한 실력입니다! 카드가 강화됩니다.'
              : '아쉽지만 다음 배틀을 위해 복습하세요.'}
          </Text>

          {/* 전적 패널 */}
          <View style={styles.statsPanel}>
            <View style={styles.statsPanelInner}>
              <View style={styles.statsRow}>
                <Text style={styles.statsLabel}>ROUNDS</Text>
                <Text style={styles.statsValue}>{round}</Text>
              </View>
              <View style={styles.statsRow}>
                <Text style={styles.statsLabel}>ACCURACY</Text>
                <Text style={styles.statsValue}>
                  {accuracy}% ({stats.correct}/{stats.total})
                </Text>
              </View>
              <View style={styles.statsRow}>
                <Text style={styles.statsLabel}>DAMAGE</Text>
                <Text style={styles.statsValue}>{stats.damageDealt}</Text>
              </View>
            </View>
          </View>

          {/* 복습 큐 안내 */}
          {stats.wrong > 0 && (
            <View style={styles.reviewNotice}>
              <View style={styles.reviewNoticeInner}>
                <Text style={styles.reviewNoticeText}>
                  🔁 이번 배틀에서 틀린 문제 {stats.wrong}개가 복습 큐에 추가됩니다.
                </Text>
              </View>
            </View>
          )}

          {/* 액션 버튼 */}
          <View style={styles.resultActions}>
            <Button
              label="복습 큐 확인"
              variant="danger"
              size="lg"
              fullWidth
              onPress={() => router.replace('/review')}
            />
            <Button
              label="배틀 목록으로"
              variant="ghost"
              size="lg"
              fullWidth
              onPress={() => router.replace('/(tabs)/battle')}
            />
          </View>
        </View>
      </View>
    );
  }

  // ===== 배틀 진행 화면 =====
  return (
    <View style={styles.container}>
      {/* ── 배틀 필드 ── */}
      <View style={styles.battleField}>
        {/* 상대 HP */}
        <HPBar
          nickname={opponent.nickname}
          hp={opponentHp}
          maxHp={MAX_HP}
          level={OPPONENT_LEVEL}
        />

        {/* 아레나 – 스프라이트 배치 */}
        <View style={styles.arenaFloor}>
          {/* 지면 영역 */}
          <View style={styles.groundArea} />
          <View style={styles.groundLine} />

          {/* 상대 스프라이트 (우상단) */}
          <Animated.View
            style={[
              styles.enemySpriteWrap,
              {
                opacity: enemyFlash,
                transform: [{ translateX: enemyAttackX }],
              },
            ]}
          >
            <PixelSprite type="dragon" scale={2} />
          </Animated.View>

          {/* 내 스프라이트 (좌하단) */}
          <Animated.View
            style={[
              styles.playerSpriteWrap,
              {
                opacity: playerFlash,
                transform: [{ translateX: playerAttackX }],
              },
            ]}
          >
            <PixelSprite type="wizard" scale={2} />
          </Animated.View>

          {/* 데미지 숫자 */}
          {damageDisplay && (
            <Animated.View
              style={[
                styles.damageNumberWrap,
                damageDisplay.target === 'enemy'
                  ? styles.damageOnEnemy
                  : styles.damageOnPlayer,
                {
                  opacity: damageOpacity,
                  transform: [{ translateY: damageTranslateY }],
                },
              ]}
            >
              <Text
                style={[
                  styles.damageText,
                  {
                    color:
                      damageDisplay.amount > 0
                        ? Colors.pixelYellow
                        : Colors.textMuted,
                  },
                ]}
              >
                {damageDisplay.amount > 0
                  ? `-${damageDisplay.amount}`
                  : 'MISS!'}
              </Text>
            </Animated.View>
          )}

          {/* 라운드 카운터 */}
          <View style={styles.roundBadge}>
            <Text style={styles.roundText}>R{round}</Text>
          </View>
        </View>

        {/* 내 HP */}
        <HPBar
          nickname="WordMaster"
          hp={playerHp}
          maxHp={MAX_HP}
          level={PLAYER_LEVEL}
          isPlayer
        />
      </View>

      {/* ── 배틀 로그 (레트로 텍스트박스) ── */}
      <View style={styles.logOuter}>
        <ScrollView
          style={styles.logInner}
          contentContainerStyle={styles.logContent}
          ref={ref => ref?.scrollToEnd({ animated: true })}
          showsVerticalScrollIndicator={false}
        >
          {logs.slice(-3).map(log => (
            <Text
              key={log.id}
              style={[styles.logText, { color: log.color ?? Colors.textSecondary }]}
            >
              {log.text}
            </Text>
          ))}
        </ScrollView>
      </View>

      {/* ── 액션 영역 ── */}
      <View style={styles.actionArea}>
        {/* 카드 선택 (JRPG 커맨드 메뉴) */}
        {phase === 'select_card' && (
          <View style={styles.commandSection}>
            <View style={styles.commandHeader}>
              <Text style={styles.commandTitle}>▼ ATTACK</Text>
            </View>
            <View style={styles.cardGrid}>
              {PLAYER_CARDS.map(card => (
                <BattleCard
                  key={card.id}
                  card={card}
                  isSelected={selectedCard?.id === card.id}
                  onSelect={handleCardSelect}
                />
              ))}
            </View>
          </View>
        )}

        {/* 문제 풀기 */}
        {phase === 'answer_question' && currentQuestion && (
          <ScrollView
            style={styles.questionScroll}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.questionContent}
          >
            <Text style={styles.questionTitle}>
              ⚔ {selectedCard?.name} 공격!
            </Text>
            <Text style={styles.questionText}>
              {currentQuestion.question}
            </Text>
            <AnswerOptions
              options={currentQuestion.options}
              correctIndex={currentQuestion.correctIndex}
              selectedIndex={answerIndex}
              onSelect={handleAnswer}
            />
          </ScrollView>
        )}

        {/* 데미지 결과 → 계속하기 */}
        {phase === 'show_damage' && (
          <View style={styles.centerAction}>
            <Button
              label="계속하기 →"
              variant="primary"
              size="lg"
              fullWidth
              onPress={handleNextRound}
            />
          </View>
        )}

        {/* 상대 턴 */}
        {phase === 'opponent_turn' && (
          <View style={styles.centerAction}>
            <Text style={styles.opponentTurnText}>
              {opponent.nickname}의 공격 중...
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

const MONO = Platform.select({ ios: 'Menlo', android: 'monospace' });

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  // ═══ 배틀 필드 ═══
  battleField: {
    backgroundColor: Colors.pixelBg,
    borderBottomWidth: 2,
    borderBottomColor: Colors.pixelBorder,
    paddingHorizontal: Spacing.sm,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.xs,
    gap: Spacing.xs,
  },

  // 아레나 바닥 (스프라이트 영역)
  arenaFloor: {
    height: 160,
    position: 'relative',
    overflow: 'hidden',
  },
  groundArea: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '35%',
    backgroundColor: '#111820',
  },
  groundLine: {
    position: 'absolute',
    bottom: '35%',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: Colors.pixelBorder,
  },

  // 스프라이트 위치
  enemySpriteWrap: {
    position: 'absolute',
    right: 24,
    top: 4,
  },
  playerSpriteWrap: {
    position: 'absolute',
    left: 16,
    bottom: 8,
  },

  // 데미지 숫자
  damageNumberWrap: {
    position: 'absolute',
    zIndex: 10,
  },
  damageOnEnemy: {
    right: 50,
    top: 10,
  },
  damageOnPlayer: {
    left: 50,
    bottom: 40,
  },
  damageText: {
    fontSize: 22,
    fontWeight: '900',
    fontFamily: MONO,
    textShadowColor: 'rgba(0,0,0,0.9)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0,
  },

  // 라운드 배지
  roundBadge: {
    position: 'absolute',
    top: 4,
    left: 4,
    backgroundColor: Colors.pixelBorder,
    borderWidth: 1,
    borderColor: '#444',
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  roundText: {
    fontSize: 9,
    fontWeight: '900',
    color: Colors.textMuted,
    fontFamily: MONO,
    letterSpacing: 1,
  },

  // ═══ 배틀 로그 (레트로 텍스트박스) ═══
  logOuter: {
    borderWidth: 2,
    borderColor: Colors.pixelBorder,
    backgroundColor: Colors.pixelBg,
    marginHorizontal: Spacing.sm,
    marginVertical: Spacing.xs,
  },
  logInner: {
    borderWidth: 1,
    borderColor: '#444',
    margin: 2,
    maxHeight: 64,
  },
  logContent: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    gap: 2,
  },
  logText: {
    fontSize: FontSize.sm,
    lineHeight: 16,
    fontFamily: MONO,
  },

  // ═══ 액션 영역 ═══
  actionArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  // 커맨드 메뉴
  commandSection: {
    padding: Spacing.sm,
    gap: Spacing.sm,
  },
  commandHeader: {
    backgroundColor: Colors.pixelBg,
    borderWidth: 2,
    borderColor: Colors.pixelBorder,
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  commandTitle: {
    fontSize: FontSize.sm,
    fontWeight: '900',
    color: Colors.pixelYellow,
    fontFamily: MONO,
    letterSpacing: 1,
  },
  cardGrid: {
    flexDirection: 'row',
    gap: 6,
  },

  // 문제 풀기
  questionScroll: {
    flex: 1,
  },
  questionContent: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  questionTitle: {
    fontSize: FontSize.md,
    fontWeight: '800',
    color: Colors.accent,
    fontFamily: MONO,
  },
  questionText: {
    fontSize: FontSize.base,
    fontWeight: '600',
    color: Colors.text,
    lineHeight: 22,
    marginBottom: Spacing.sm,
  },

  // 계속하기 / 상대 턴
  centerAction: {
    padding: Spacing.xl,
    justifyContent: 'center',
  },
  opponentTurnText: {
    fontSize: FontSize.lg,
    color: Colors.textMuted,
    textAlign: 'center',
    fontWeight: '700',
    fontFamily: MONO,
  },

  // ═══ 결과 화면 ═══
  resultContainer: {
    flex: 1,
    padding: Spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.lg,
  },
  resultTitle: {
    fontSize: FontSize.display,
    fontWeight: '900',
    letterSpacing: 4,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
  },
  resultSpriteWrap: {
    marginVertical: Spacing.sm,
  },
  resultSub: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },

  // 전적 패널
  statsPanel: {
    width: '100%',
    borderWidth: 2,
    borderColor: Colors.pixelBorder,
    backgroundColor: Colors.pixelBg,
  },
  statsPanelInner: {
    borderWidth: 1,
    borderColor: '#444',
    margin: 2,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statsLabel: {
    fontSize: FontSize.sm,
    fontWeight: '800',
    color: Colors.textMuted,
    fontFamily: MONO,
    letterSpacing: 1,
  },
  statsValue: {
    fontSize: FontSize.md,
    fontWeight: '900',
    color: Colors.text,
    fontFamily: MONO,
  },

  // 복습 안내
  reviewNotice: {
    width: '100%',
    borderWidth: 2,
    borderColor: Colors.danger,
    backgroundColor: Colors.pixelBg,
  },
  reviewNoticeInner: {
    borderWidth: 1,
    borderColor: `${Colors.danger}66`,
    margin: 2,
    padding: Spacing.md,
  },
  reviewNoticeText: {
    fontSize: FontSize.md,
    color: Colors.danger,
    fontWeight: '700',
  },

  // 결과 버튼
  resultActions: {
    width: '100%',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
});
