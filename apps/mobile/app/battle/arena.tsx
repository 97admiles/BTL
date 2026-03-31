/**
 * app/battle/arena.tsx
 *
 * 배틀 진행 화면.
 * 포켓몬스터 방식 UI:
 *   - 상단: 상대 캐릭터 + HP 바
 *   - 하단: 내 캐릭터 + HP 바
 *   - 중간: 배틀 로그
 * 흐름: 카드 선택 → 문제 풀기 → HP 데미지 계산 → 다음 라운드 or 결과
 *
 * TODO: 실제 서비스에서는 async 배틀 엔진 API (POST /api/battles/:id/turn)로 교체.
 * TODO: 배틀 완료 시 복습 큐 자동 업데이트 API 연동.
 * TODO: 배틀 결과를 배틀 통계에 반영하는 API 연동.
 */

import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/colors';
import { MOCK_CARDS } from '@/constants/mock-cards';
import { MOCK_ARENA_OPPONENT } from '@/constants/mock-battles';
import { MOCK_QUESTIONS } from '@/constants/mock-questions';
import { HPBar } from '@/components/battle/HPBar';
import { BattleCard } from '@/components/battle/BattleCard';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { AnswerOptions } from '@/components/study/AnswerOptions';
import type { MockSkillCard } from '@/constants/mock-cards';
import type { MockQuestion } from '@/constants/mock-questions';

// 배틀 단계 흐름
type BattlePhase =
  | 'select_card' // 공격 카드 선택
  | 'answer_question' // 문제 풀기
  | 'show_damage' // 데미지 결과 표시
  | 'opponent_turn' // 상대 턴 (mock: 자동)
  | 'battle_end'; // 배틀 결과

const PLAYER_CARDS = MOCK_CARDS.slice(0, 4); // 배틀에 사용할 카드 4장
const MAX_HP = 100;

// 데미지 계산: 정답 시 공격카드 power의 20%, 오답이면 0
// TODO: 실제 서비스에서는 서버 사이드 배틀 엔진이 계산
function calcDamage(card: MockSkillCard, isCorrect: boolean): number {
  if (!isCorrect) return 0;
  return Math.round(card.power * 0.2);
}

interface BattleLog {
  id: string;
  text: string;
  color?: string;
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
  const [logs, setLogs] = useState<BattleLog[]>([
    { id: 'init', text: '배틀이 시작됩니다! 공격 카드를 선택하세요.', color: Colors.text },
  ]);

  const opponent = MOCK_ARENA_OPPONENT;
  const isPlayerWin = opponentHp <= 0;
  const isPlayerLoss = playerHp <= 0;

  function addLog(text: string, color?: string) {
    setLogs((prev) => [...prev, { id: `log-${Date.now()}`, text, color }]);
  }

  function handleCardSelect(card: MockSkillCard) {
    setSelectedCard(card);
    // 랜덤 문제 선택 (실제 서비스에서는 카드 카테고리 기반 추천)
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

    if (isCorrect) {
      addLog(`정답! ${selectedCard.name}이(가) ${damage} 데미지를 입혔습니다.`, Colors.success);
    } else {
      addLog('오답... 데미지를 입히지 못했습니다. 복습 큐에 추가됩니다.', Colors.danger);
    }

    setTimeout(() => {
      setOpponentHp((hp) => Math.max(0, hp - damage));
      setPhase('show_damage');
    }, 600);
  }

  function handleNextRound() {
    if (opponentHp <= 0 || playerHp <= 0) {
      setPhase('battle_end');
      return;
    }

    // 상대 자동 공격 (mock: 고정 10~20 데미지)
    setPhase('opponent_turn');
    const opponentDamage = Math.floor(Math.random() * 11) + 10;
    addLog(`${opponent.nickname}의 반격! ${opponentDamage} 데미지를 받았습니다.`, Colors.danger);

    setTimeout(() => {
      setPlayerHp((hp) => {
        const newHp = Math.max(0, hp - opponentDamage);
        if (newHp <= 0) {
          setPhase('battle_end');
          addLog('패배... 하지만 이 경험이 다음 배틀을 강하게 만듭니다.', Colors.textMuted);
        } else {
          setRound((r) => r + 1);
          setSelectedCard(null);
          setCurrentQuestion(null);
          setAnswerIndex(null);
          setPhase('select_card');
          addLog(`라운드 ${round + 1} 시작. 다음 공격 카드를 선택하세요.`, Colors.text);
        }
        return newHp;
      });
    }, 800);
  }

  // 배틀 결과 화면
  if (phase === 'battle_end' || isPlayerWin || isPlayerLoss) {
    const won = opponentHp <= 0 && playerHp > 0;
    const reviewCount = logs.filter((l) => l.color === Colors.danger).length;

    return (
      <View style={styles.container}>
        <View style={styles.resultContainer}>
          <Text style={styles.resultEmoji}>{won ? '🏆' : '💀'}</Text>
          <Text style={[styles.resultTitle, { color: won ? Colors.success : Colors.danger }]}>
            {won ? '승리!' : '패배'}
          </Text>
          <Text style={styles.resultSub}>
            {won
              ? '훌륭한 실력입니다! 카드가 강화됩니다.'
              : '아쉽지만 다음 배틀을 위해 복습하세요.'}
          </Text>

          {reviewCount > 0 && (
            <Card variant="danger" style={styles.reviewNotice}>
              <Text style={styles.reviewNoticeText}>
                🔁 이번 배틀에서 틀린 문제 {reviewCount}개가 복습 큐에 추가됩니다.
              </Text>
            </Card>
          )}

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

  return (
    <View style={styles.container}>
      {/* 배틀 필드 */}
      <View style={styles.field}>
        {/* 상대 영역 */}
        <View style={styles.opponentArea}>
          <HPBar
            nickname={opponent.nickname}
            hp={opponentHp}
            maxHp={MAX_HP}
          />
          <Text style={styles.opponentEmoji}>{opponent.emoji}</Text>
        </View>

        {/* 라운드 표시 */}
        <View style={styles.roundBadge}>
          <Text style={styles.roundText}>Round {round}</Text>
        </View>

        {/* 내 영역 */}
        <View style={styles.playerArea}>
          <Text style={styles.playerEmoji}>🧙</Text>
          <HPBar
            nickname="WordMaster"
            hp={playerHp}
            maxHp={MAX_HP}
            isPlayer
          />
        </View>
      </View>

      {/* 배틀 로그 */}
      <ScrollView
        style={styles.logArea}
        contentContainerStyle={styles.logContent}
        ref={(ref) => ref?.scrollToEnd({ animated: true })}
      >
        {logs.slice(-4).map((log) => (
          <Text key={log.id} style={[styles.logText, { color: log.color ?? Colors.textMuted }]}>
            {log.text}
          </Text>
        ))}
      </ScrollView>

      {/* 액션 영역 */}
      <View style={styles.actionArea}>
        {/* 카드 선택 */}
        {phase === 'select_card' && (
          <View style={styles.cardSelectArea}>
            <Text style={styles.actionTitle}>공격 카드 선택</Text>
            {PLAYER_CARDS.map((card) => (
              <BattleCard
                key={card.id}
                card={card}
                isSelected={selectedCard?.id === card.id}
                onSelect={handleCardSelect}
              />
            ))}
          </View>
        )}

        {/* 문제 풀기 */}
        {phase === 'answer_question' && currentQuestion && (
          <ScrollView style={styles.questionArea} showsVerticalScrollIndicator={false}>
            <Text style={styles.actionTitle}>문제 풀기</Text>
            <Text style={styles.battleQuestion}>{currentQuestion.question}</Text>
            <AnswerOptions
              options={currentQuestion.options}
              correctIndex={currentQuestion.correctIndex}
              selectedIndex={answerIndex}
              onSelect={handleAnswer}
            />
          </ScrollView>
        )}

        {/* 데미지 확인 후 다음 */}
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

        {/* 상대 턴 중 */}
        {phase === 'opponent_turn' && (
          <View style={styles.centerAction}>
            <Text style={styles.opponentTurnText}>상대방이 공격 중...</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  // 배틀 필드
  field: {
    backgroundColor: Colors.surfaceLight,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  opponentArea: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  opponentEmoji: {
    fontSize: 40,
  },
  roundBadge: {
    alignItems: 'center',
    paddingVertical: 2,
  },
  roundText: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.textMuted,
    letterSpacing: 1,
  },
  playerArea: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  playerEmoji: {
    fontSize: 40,
  },
  // 로그
  logArea: {
    maxHeight: 80,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  logContent: {
    padding: 10,
    gap: 4,
  },
  logText: {
    fontSize: 12,
    lineHeight: 18,
  },
  // 액션 영역
  actionArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  cardSelectArea: {
    padding: 14,
    gap: 8,
  },
  actionTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.textMuted,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  questionArea: {
    padding: 14,
    gap: 12,
  },
  battleQuestion: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
    lineHeight: 22,
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  centerAction: {
    padding: 20,
    justifyContent: 'center',
  },
  opponentTurnText: {
    fontSize: 16,
    color: Colors.textMuted,
    textAlign: 'center',
    fontWeight: '600',
  },
  // 배틀 결과
  resultContainer: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  resultEmoji: {
    fontSize: 80,
  },
  resultTitle: {
    fontSize: 36,
    fontWeight: '900',
  },
  resultSub: {
    fontSize: 14,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
  reviewNotice: {
    width: '100%',
    padding: 14,
  },
  reviewNoticeText: {
    fontSize: 13,
    color: Colors.danger,
    fontWeight: '600',
  },
  resultActions: {
    width: '100%',
    gap: 10,
    marginTop: 8,
  },
});
