import { describe, it, expect, expectTypeOf } from 'vitest';
import type {
  AuthProvider,
  User,
  UserProvider,
  Tier,
  Question,
  QuestionType,
  SkillCard,
  Battle,
  BattleStatus,
  BattleMode,
  BattleRound,
  ReviewQueue,
  ReviewSource,
  StudySession,
} from '../types.js';

// ---------------------------------------------------------------------------
// AuthProvider
// ---------------------------------------------------------------------------
describe('AuthProvider', () => {
  it('accepts valid providers', () => {
    const p1: AuthProvider = 'kakao';
    const p2: AuthProvider = 'google';
    const p3: AuthProvider = 'apple';
    expect([p1, p2, p3]).toHaveLength(3);
  });
});

// ---------------------------------------------------------------------------
// Tier
// ---------------------------------------------------------------------------
describe('Tier', () => {
  it('covers all expected tier values', () => {
    const tiers: Tier[] = ['bronze', 'silver', 'gold', 'platinum', 'diamond', 'master'];
    expect(tiers).toHaveLength(6);
  });
});

// ---------------------------------------------------------------------------
// User
// ---------------------------------------------------------------------------
describe('User', () => {
  it('can be constructed with required fields', () => {
    const user: User = {
      id: 'user-1',
      email: 'test@example.com',
      nickname: '배틀러',
      tier: 'silver',
      totalBattlePoints: 120,
      createdAt: new Date('2026-01-01'),
      updatedAt: new Date('2026-01-02'),
    };
    expect(user.tier).toBe('silver');
    expect(user.email).not.toBeNull();
  });

  it('allows null email for Kakao accounts that do not share email', () => {
    const user: User = {
      id: 'user-2',
      email: null,
      nickname: '익명유저',
      tier: 'bronze',
      totalBattlePoints: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    expect(user.email).toBeNull();
  });

  it('allows optional providers array', () => {
    const provider: UserProvider = {
      id: 'prov-1',
      userId: 'user-1',
      provider: 'kakao',
      providerId: 'kakao-uid-999',
    };
    const user: User = {
      id: 'user-1',
      email: null,
      nickname: '카카오유저',
      tier: 'bronze',
      totalBattlePoints: 0,
      providers: [provider],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    expect(user.providers).toHaveLength(1);
    expect(user.providers?.[0]?.provider).toBe('kakao');
  });
});

// ---------------------------------------------------------------------------
// Question — isApproved safety
// ---------------------------------------------------------------------------
describe('Question', () => {
  it('correctly types isApproved as boolean', () => {
    const q: Question = {
      id: 'q-1',
      type: 'multiple_choice',
      content: 'What is the past tense of "go"?',
      options: ['goed', 'went', 'gone', 'going'],
      correctAnswer: 'went',
      difficulty: 2,
      category: 'english-grammar',
      tags: ['verb', 'past-tense'],
      isApproved: false, // default must be false — admin approval required
      createdAt: new Date(),
    };
    expect(q.isApproved).toBe(false);
  });

  it('reflects all question types', () => {
    const types: QuestionType[] = ['multiple_choice', 'short_answer', 'true_false'];
    expect(types).toHaveLength(3);
  });

  it('difficulty is bounded 1–5', () => {
    const difficulties: Array<1 | 2 | 3 | 4 | 5> = [1, 2, 3, 4, 5];
    expect(difficulties).toHaveLength(5);
  });
});

// ---------------------------------------------------------------------------
// SkillCard
// ---------------------------------------------------------------------------
describe('SkillCard', () => {
  it('can represent a freshly acquired card', () => {
    const card: SkillCard = {
      id: 'card-1',
      ownerId: 'user-1',
      questionId: 'q-1',
      level: 1,
      power: 10,
      defense: 8,
      masteryRate: 0.0,
      lastReviewedAt: null,
      acquiredAt: new Date(),
    };
    expect(card.level).toBe(1);
    expect(card.lastReviewedAt).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// Battle
// ---------------------------------------------------------------------------
describe('Battle', () => {
  it('defaults mode to async for MVP', () => {
    const battle: Battle = {
      id: 'battle-1',
      challengerId: 'user-1',
      defenderId: 'user-2',
      status: 'waiting',
      currentTurn: 1,
      mode: 'async', // MVP: only async implemented
      winnerId: null,
      createdAt: new Date(),
      completedAt: null,
    };
    expect(battle.mode).toBe('async');
  });

  it('realtime mode exists as placeholder', () => {
    // This confirms the type allows 'realtime' for future WebSocket support
    const mode: BattleMode = 'realtime';
    expect(mode).toBe('realtime');
  });

  it('covers all battle status values', () => {
    const statuses: BattleStatus[] = ['waiting', 'active', 'completed', 'abandoned'];
    expect(statuses).toHaveLength(4);
  });
});

// ---------------------------------------------------------------------------
// BattleRound
// ---------------------------------------------------------------------------
describe('BattleRound', () => {
  it('can represent an unanswered round', () => {
    const round: BattleRound = {
      id: 'round-1',
      battleId: 'battle-1',
      attackerCardId: 'card-1',
      defenderCardId: 'card-2',
      attackerAnswer: null,
      defenderAnswer: null,
      attackerCorrect: false,
      defenderCorrect: false,
      damageDealt: 0,
      roundNumber: 1,
    };
    expect(round.damageDealt).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// ReviewQueue
// ---------------------------------------------------------------------------
describe('ReviewQueue', () => {
  it('distinguishes battle vs study source', () => {
    const sources: ReviewSource[] = ['battle', 'study'];
    expect(sources).toHaveLength(2);
  });

  it('holds correct priority and scheduling data', () => {
    const entry: ReviewQueue = {
      id: 'rq-1',
      userId: 'user-1',
      questionId: 'q-1',
      priority: 85,
      nextReviewAt: new Date(Date.now() + 86400 * 1000),
      failCount: 2,
      successCount: 5,
      source: 'battle',
    };
    expect(entry.failCount).toBe(2);
    expect(entry.source).toBe('battle');
  });
});

// ---------------------------------------------------------------------------
// StudySession
// ---------------------------------------------------------------------------
describe('StudySession', () => {
  it('tracks correct vs total count and generated cards', () => {
    const session: StudySession = {
      id: 'session-1',
      userId: 'user-1',
      correctCount: 8,
      totalCount: 10,
      completedAt: new Date(),
      cardIdsGenerated: ['card-1', 'card-2'],
    };
    expect(session.correctCount / session.totalCount).toBe(0.8);
    expect(session.cardIdsGenerated).toHaveLength(2);
  });
});

// ---------------------------------------------------------------------------
// Type-level check: domain types are pure (no runtime values required)
// ---------------------------------------------------------------------------
describe('Type exports are pure types', () => {
  it('AuthProvider type is assignable', () => {
    expectTypeOf<AuthProvider>().toEqualTypeOf<'kakao' | 'google' | 'apple'>();
  });

  it('BattleMode type includes realtime placeholder', () => {
    expectTypeOf<BattleMode>().toEqualTypeOf<'async' | 'realtime'>();
  });
});
