/**
 * packages/domain/src/index.ts
 *
 * Public API of the domain package. All types are re-exported from here.
 * Import from '@battlelearn/domain', never from internal paths.
 */

export type {
  // Auth
  AuthProvider,
  UserProvider,
  // User
  Tier,
  User,
  // Question
  QuestionType,
  Question,
  // Skill Card
  SkillCard,
  // Battle
  BattleStatus,
  BattleMode,
  Battle,
  BattleRound,
  // Review Queue
  ReviewSource,
  ReviewQueue,
  // Study Session
  StudySession,
} from './types.js';
