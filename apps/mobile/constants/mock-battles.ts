/**
 * constants/mock-battles.ts
 *
 * Mock 배틀 데이터.
 * 배틀은 승패 기록만이 아니라 복습 환류를 위한 핵심 장치다.
 * battleResult의 reviewCardsAdded는 배틀 후 복습 큐에 추가된 항목을 나타낸다.
 *
 * TODO: 실제 서비스에서는 WebSocket(async mode 우선) + 배틀 엔진으로 교체.
 */

export interface MockBattleParticipant {
  userId: string;
  nickname: string;
  tier: string;
  emoji: string;
  hp: number;
  maxHp: number;
  selectedCardId: string | null;
}

export interface MockActiveBattle {
  id: string;
  challenger: MockBattleParticipant;
  defender: MockBattleParticipant;
  status: 'my_turn' | 'opponent_turn' | 'waiting';
  currentRound: number;
  maxRounds: number;
  mode: 'async';
  createdAt: string;
}

export interface MockCompletedBattle {
  id: string;
  opponentNickname: string;
  opponentTier: string;
  result: 'win' | 'loss';
  myScore: number;
  opponentScore: number;
  completedAt: string;
  /** 배틀 후 복습 큐에 추가된 문제 수 — 배틀의 학습 환류 핵심 지표 */
  reviewCardsAdded: number;
}

export const MOCK_ACTIVE_BATTLES: MockActiveBattle[] = [
  {
    id: 'battle-001',
    challenger: {
      userId: 'user-001',
      nickname: 'WordMaster',
      tier: 'GOLD',
      emoji: '⚔️',
      hp: 85,
      maxHp: 100,
      selectedCardId: 'card-003',
    },
    defender: {
      userId: 'user-002',
      nickname: 'GrammarGuru',
      tier: 'PLATINUM',
      emoji: '🛡️',
      hp: 60,
      maxHp: 100,
      selectedCardId: 'card-009',
    },
    status: 'my_turn',
    currentRound: 3,
    maxRounds: 5,
    mode: 'async',
    createdAt: '2026-03-31T10:00:00Z',
  },
  {
    id: 'battle-002',
    challenger: {
      userId: 'user-003',
      nickname: 'PhraseMaster',
      tier: 'SILVER',
      emoji: '🧙',
      hp: 70,
      maxHp: 100,
      selectedCardId: null,
    },
    defender: {
      userId: 'user-001',
      nickname: 'WordMaster',
      tier: 'GOLD',
      emoji: '⚔️',
      hp: 45,
      maxHp: 100,
      selectedCardId: 'card-001',
    },
    status: 'opponent_turn',
    currentRound: 2,
    maxRounds: 5,
    mode: 'async',
    createdAt: '2026-03-30T18:00:00Z',
  },
];

export const MOCK_COMPLETED_BATTLES: MockCompletedBattle[] = [
  {
    id: 'battle-c001',
    opponentNickname: 'VocabVictor',
    opponentTier: 'GOLD',
    result: 'win',
    myScore: 3,
    opponentScore: 1,
    completedAt: '2026-03-29T14:30:00Z',
    reviewCardsAdded: 2,
  },
  {
    id: 'battle-c002',
    opponentNickname: 'SyntaxSage',
    opponentTier: 'PLATINUM',
    result: 'loss',
    myScore: 1,
    opponentScore: 3,
    completedAt: '2026-03-28T20:00:00Z',
    reviewCardsAdded: 4,
  },
  {
    id: 'battle-c003',
    opponentNickname: 'TenseTitan',
    opponentTier: 'GOLD',
    result: 'win',
    myScore: 3,
    opponentScore: 2,
    completedAt: '2026-03-27T16:00:00Z',
    reviewCardsAdded: 1,
  },
  {
    id: 'battle-c004',
    opponentNickname: 'PhraseHunter',
    opponentTier: 'SILVER',
    result: 'win',
    myScore: 3,
    opponentScore: 0,
    completedAt: '2026-03-26T11:00:00Z',
    reviewCardsAdded: 0,
  },
  {
    id: 'battle-c005',
    opponentNickname: 'ReadRider',
    opponentTier: 'GOLD',
    result: 'loss',
    myScore: 2,
    opponentScore: 3,
    completedAt: '2026-03-25T09:00:00Z',
    reviewCardsAdded: 3,
  },
];

// 배틀 아레나용 mock 상대 (신규 배틀 매칭)
export const MOCK_ARENA_OPPONENT: MockBattleParticipant = {
  userId: 'user-enemy',
  nickname: 'GrammarGuru',
  tier: 'PLATINUM',
  emoji: '🧙',
  hp: 100,
  maxHp: 100,
  selectedCardId: 'card-009',
};
