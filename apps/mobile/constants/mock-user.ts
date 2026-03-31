/**
 * constants/mock-user.ts
 *
 * Mock 사용자 데이터.
 * TODO: 실제 API 연동 시 이 파일을 services/user.ts 의 API 호출로 교체.
 */

export const MOCK_USER = {
  id: 'user-001',
  nickname: 'WordMaster',
  tier: 'GOLD' as const,
  tierPoints: 1840,
  consecutiveDays: 12,
  totalCards: 47,
  battleWinRate: 68,
  rank: 23,
  totalBattles: 34,
  wins: 23,
  losses: 11,
  totalStudyMinutes: 1240,
  totalQuestions: 312,
  correctRate: 78,
  // 오늘의 미션 진행 상황
  dailyMission: {
    target: 10,
    completed: 7,
  },
  // 최근 학습 히스토리
  recentActivity: [
    { date: '2026-03-31', questions: 15, correctRate: 80 },
    { date: '2026-03-30', questions: 10, correctRate: 70 },
    { date: '2026-03-29', questions: 12, correctRate: 83 },
    { date: '2026-03-28', questions: 8, correctRate: 75 },
    { date: '2026-03-27', questions: 20, correctRate: 90 },
  ],
} as const;

export type MockUser = typeof MOCK_USER;
