/**
 * constants/mock-review.ts
 *
 * Mock 복습 큐 데이터.
 * 복습 우선순위는 정답률, 오답 유형, 최근 노출 이력, 배틀 결과를 반영한다.
 * (Retrieval Practice + Spaced Practice 원칙 반영)
 *
 * TODO: 실제 서비스에서는 복습 우선순위 알고리즘이 동적으로 계산.
 * TODO: priority 값은 서버가 결정하고, 클라이언트는 정렬만 수행.
 */

export type ReviewPriority = 'urgent' | 'normal' | 'scheduled';
export type ReviewSource = 'battle' | 'study';

export interface MockReviewItem {
  id: string;
  questionId: string;
  questionPreview: string;
  category: 'vocabulary' | 'grammar' | 'reading' | 'business';
  priority: ReviewPriority;
  source: ReviewSource;
  /** 마지막으로 틀린 날짜 */
  lastFailedAt: string;
  failCount: number;
  successCount: number;
  /** 다음 복습 예정일 */
  nextReviewAt: string;
}

export const MOCK_REVIEW_ITEMS: MockReviewItem[] = [
  {
    id: 'rv-001',
    questionId: 'q-009',
    questionPreview: 'If I _____ you, I would apologize immediately. (Subjunctive)',
    category: 'grammar',
    priority: 'urgent',
    source: 'battle',
    lastFailedAt: '2026-03-31',
    failCount: 3,
    successCount: 1,
    nextReviewAt: '2026-03-31',
  },
  {
    id: 'rv-002',
    questionId: 'q-005',
    questionPreview: 'Past perfect: "By the time I arrived, she _____ already left."',
    category: 'grammar',
    priority: 'urgent',
    source: 'battle',
    lastFailedAt: '2026-03-30',
    failCount: 4,
    successCount: 2,
    nextReviewAt: '2026-03-31',
  },
  {
    id: 'rv-003',
    questionId: 'q-004',
    questionPreview: '"The CEO\'s decision was _____, as it saved the company..."',
    category: 'vocabulary',
    priority: 'urgent',
    source: 'study',
    lastFailedAt: '2026-03-30',
    failCount: 2,
    successCount: 3,
    nextReviewAt: '2026-03-31',
  },
  {
    id: 'rv-004',
    questionId: 'q-001',
    questionPreview: 'What does "ephemeral" mean?',
    category: 'vocabulary',
    priority: 'normal',
    source: 'study',
    lastFailedAt: '2026-03-28',
    failCount: 1,
    successCount: 4,
    nextReviewAt: '2026-04-01',
  },
  {
    id: 'rv-005',
    questionId: 'q-007',
    questionPreview: 'Business email: most appropriate phrase to begin a request?',
    category: 'business',
    priority: 'normal',
    source: 'study',
    lastFailedAt: '2026-03-27',
    failCount: 2,
    successCount: 2,
    nextReviewAt: '2026-04-01',
  },
  {
    id: 'rv-006',
    questionId: 'q-003',
    questionPreview: 'What does "ubiquitous" mean?',
    category: 'vocabulary',
    priority: 'normal',
    source: 'battle',
    lastFailedAt: '2026-03-25',
    failCount: 1,
    successCount: 5,
    nextReviewAt: '2026-04-02',
  },
  {
    id: 'rv-007',
    questionId: 'q-011',
    questionPreview: 'Which phrase means "to reach an agreement after negotiation"?',
    category: 'business',
    priority: 'scheduled',
    source: 'study',
    lastFailedAt: '2026-03-20',
    failCount: 1,
    successCount: 6,
    nextReviewAt: '2026-04-05',
  },
  {
    id: 'rv-008',
    questionId: 'q-012',
    questionPreview: 'What does "ambiguous" mean?',
    category: 'vocabulary',
    priority: 'scheduled',
    source: 'study',
    lastFailedAt: '2026-03-18',
    failCount: 1,
    successCount: 7,
    nextReviewAt: '2026-04-07',
  },
];

// 배틀에서 틀린 복습 항목만 필터링
export function getBattleReviewItems(items: MockReviewItem[]): MockReviewItem[] {
  return items.filter((item) => item.source === 'battle');
}

// 우선순위별 정렬 (urgent → normal → scheduled)
const PRIORITY_ORDER: Record<ReviewPriority, number> = { urgent: 0, normal: 1, scheduled: 2 };

export function sortReviewByPriority(items: MockReviewItem[]): MockReviewItem[] {
  return [...items].sort((a, b) => {
    const priorityDiff = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
    if (priorityDiff !== 0) return priorityDiff;
    // 같은 우선순위면 failCount 내림차순
    return b.failCount - a.failCount;
  });
}
