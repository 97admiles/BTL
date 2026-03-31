/**
 * packages/domain/src/types.ts
 *
 * Single source of truth for all domain types.
 * This package has ZERO runtime dependencies — pure TypeScript only.
 * All apps and services import from here. Never duplicate these types elsewhere.
 */

// ---------------------------------------------------------------------------
// Authentication — multi-provider structure
// ---------------------------------------------------------------------------

/**
 * Supported OAuth providers.
 * MVP uses Kakao only, but the structure supports Google/Apple without schema changes.
 * When adding a new provider: extend this union and add a UserProvider row.
 */
export type AuthProvider = 'kakao' | 'google' | 'apple';

export interface UserProvider {
  id: string;
  userId: string;
  provider: AuthProvider;
  /** The user's ID as issued by the external provider */
  providerId: string;
  accessToken?: string | undefined;
  refreshToken?: string | undefined;
}

// ---------------------------------------------------------------------------
// User & Tier
// ---------------------------------------------------------------------------

export type Tier =
  | 'bronze'
  | 'silver'
  | 'gold'
  | 'platinum'
  | 'diamond'
  | 'master';

export interface User {
  id: string;
  /** May be null when the provider does not share email (some Kakao accounts) */
  email: string | null;
  nickname: string;
  tier: Tier;
  totalBattlePoints: number;
  /** Connected OAuth providers — populated when fetched with relations */
  providers?: UserProvider[] | undefined;
  createdAt: Date;
  updatedAt: Date;
}

// ---------------------------------------------------------------------------
// Question & Content
// ---------------------------------------------------------------------------

export type QuestionType =
  | 'multiple_choice' // 4-option MCQ
  | 'short_answer' // typed text answer
  | 'true_false'; // boolean choice

/**
 * RULE: isApproved defaults to false on creation.
 * Questions with isApproved === false MUST NOT be exposed via user-facing APIs.
 * Only approved questions appear in study sessions and battles.
 * Approval is an explicit admin action.
 */
export interface Question {
  id: string;
  type: QuestionType;
  content: string;
  /** For multiple_choice: array of option strings. For others: empty or null. */
  options: string[] | null;
  correctAnswer: string;
  /** 1 (easiest) to 5 (hardest) */
  difficulty: 1 | 2 | 3 | 4 | 5;
  category: string;
  tags: string[];
  /**
   * RULE: Must be explicitly set to true by an admin before the question
   * is used in study sessions or battles. Default: false.
   */
  isApproved: boolean;
  createdAt: Date;
}

// ---------------------------------------------------------------------------
// Skill Card — learning asset produced by study sessions
// ---------------------------------------------------------------------------

export interface SkillCard {
  id: string;
  ownerId: string;
  questionId: string;
  /** Card level: 1 (new) to 5 (mastered). Increases with successful reviews. */
  level: 1 | 2 | 3 | 4 | 5;
  /** Attack stat used in battle — derived from level and masteryRate */
  power: number;
  /** Defense stat used in battle — derived from level and masteryRate */
  defense: number;
  /**
   * Proportion of correct answers for this card, 0.0–1.0.
   * Drives power/defense scaling: a card is only as strong as your recall.
   */
  masteryRate: number;
  lastReviewedAt: Date | null;
  acquiredAt: Date;
}

// ---------------------------------------------------------------------------
// Battle
// ---------------------------------------------------------------------------

export type BattleStatus =
  | 'waiting' // created, waiting for defender to accept
  | 'active' // in progress
  | 'completed' // finished normally
  | 'abandoned'; // timed out or cancelled

/**
 * Battle mode.
 * MVP: only 'async' (turn-based, no real-time WebSocket) is implemented.
 * 'realtime' is a placeholder for future WebSocket mode — do not remove.
 */
export type BattleMode = 'async' | 'realtime';

export interface Battle {
  id: string;
  challengerId: string;
  defenderId: string;
  status: BattleStatus;
  currentTurn: number;
  /**
   * MVP uses 'async' only.
   * 'realtime' placeholder preserved for future WebSocket implementation.
   */
  mode: BattleMode;
  winnerId: string | null;
  createdAt: Date;
  completedAt: Date | null;
}

export interface BattleRound {
  id: string;
  battleId: string;
  attackerCardId: string;
  defenderCardId: string;
  attackerAnswer: string | null;
  defenderAnswer: string | null;
  attackerCorrect: boolean;
  defenderCorrect: boolean;
  /** Damage dealt this round — 0 if attacker answered incorrectly */
  damageDealt: number;
  roundNumber: number;
}

// ---------------------------------------------------------------------------
// Review Queue — spaced practice + retrieval practice driver
// ---------------------------------------------------------------------------

/**
 * Where the review item originated.
 * 'battle': flagged because of a battle loss/error on this card.
 * 'study': scheduled by the spaced repetition algorithm after a study session.
 */
export type ReviewSource = 'battle' | 'study';

/**
 * Priority queue entry for a user's pending reviews.
 * Priority is dynamically adjusted by: correctRate, failCount, nextReviewAt, battle results.
 * Higher priority number = reviewed sooner.
 */
export interface ReviewQueue {
  id: string;
  userId: string;
  questionId: string;
  priority: number;
  nextReviewAt: Date;
  failCount: number;
  successCount: number;
  source: ReviewSource;
}

// ---------------------------------------------------------------------------
// Study Session
// ---------------------------------------------------------------------------

export interface StudySession {
  id: string;
  userId: string;
  correctCount: number;
  totalCount: number;
  completedAt: Date;
  /** IDs of SkillCards generated or updated during this session */
  cardIdsGenerated: string[];
}
