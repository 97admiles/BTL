/**
 * constants/mock-questions.ts
 *
 * Mock 영어 문제 데이터.
 * TODO: 실제 서비스에서는 admin 검수를 거친 문제만 노출 (isApproved: true).
 * TODO: 실제 API 연동 시 /api/questions 엔드포인트로 교체.
 */

export interface MockQuestion {
  id: string;
  type: 'multiple_choice';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  category: 'vocabulary' | 'grammar' | 'reading' | 'business';
}

export const MOCK_QUESTIONS: MockQuestion[] = [
  {
    id: 'q-001',
    type: 'multiple_choice',
    question: 'What does "ephemeral" mean?',
    options: [
      'Permanent and long-lasting',
      'Lasting only a short time',
      'Extremely important',
      'Very large in size',
    ],
    correctIndex: 1,
    explanation:
      '"Ephemeral" comes from Greek "ephemeros" (lasting a day). It describes things that exist very briefly, like morning dew or a fleeting moment.',
    difficulty: 3,
    category: 'vocabulary',
  },
  {
    id: 'q-002',
    type: 'multiple_choice',
    question: 'Choose the correct sentence:',
    options: [
      'She don\'t know the answer.',
      'She doesn\'t knows the answer.',
      'She doesn\'t know the answer.',
      'She not know the answer.',
    ],
    correctIndex: 2,
    explanation:
      'With third-person singular subjects (she/he/it), use "doesn\'t" + base verb. "doesn\'t know" is correct.',
    difficulty: 1,
    category: 'grammar',
  },
  {
    id: 'q-003',
    type: 'multiple_choice',
    question: 'What does "ubiquitous" mean?',
    options: [
      'Rare and hard to find',
      'Present everywhere at the same time',
      'Completely unknown',
      'Temporarily unavailable',
    ],
    correctIndex: 1,
    explanation:
      '"Ubiquitous" means seeming to appear everywhere at once. From Latin "ubique" (everywhere). Smartphones are ubiquitous in modern life.',
    difficulty: 3,
    category: 'vocabulary',
  },
  {
    id: 'q-004',
    type: 'multiple_choice',
    question: 'Which word best completes the sentence? "The CEO\'s decision was _____, as it saved the company from bankruptcy."',
    options: ['reckless', 'prudent', 'impulsive', 'trivial'],
    correctIndex: 1,
    explanation:
      '"Prudent" means acting with careful thought and wisdom. Since the decision saved the company, it was wise — not reckless or impulsive.',
    difficulty: 3,
    category: 'vocabulary',
  },
  {
    id: 'q-005',
    type: 'multiple_choice',
    question: 'Choose the correct past tense: "By the time I arrived, she _____ already left."',
    options: ['has', 'had', 'have', 'was'],
    correctIndex: 1,
    explanation:
      'Use past perfect (had + past participle) when one past event happened before another. "She had already left" happened before "I arrived".',
    difficulty: 2,
    category: 'grammar',
  },
  {
    id: 'q-006',
    type: 'multiple_choice',
    question: 'What does "meticulous" mean?',
    options: [
      'Careless and hasty',
      'Showing great attention to detail',
      'Completely indifferent',
      'Overly aggressive',
    ],
    correctIndex: 1,
    explanation:
      '"Meticulous" describes someone who is very careful about detail. From Latin "metus" (fear) — originally meant "fearful," evolved to mean careful.',
    difficulty: 2,
    category: 'vocabulary',
  },
  {
    id: 'q-007',
    type: 'multiple_choice',
    question: 'In a business email, which phrase is most appropriate to begin a request?',
    options: [
      'Hey, I want you to...',
      'I would appreciate it if you could...',
      'You better...',
      'Do this now:',
    ],
    correctIndex: 1,
    explanation:
      'Professional business emails use polite conditional requests. "I would appreciate it if you could..." is formal and respectful.',
    difficulty: 2,
    category: 'business',
  },
  {
    id: 'q-008',
    type: 'multiple_choice',
    question: 'What does "pragmatic" mean?',
    options: [
      'Idealistic and dreamlike',
      'Focused on practical solutions rather than theory',
      'Extremely emotional',
      'Rigid and inflexible',
    ],
    correctIndex: 1,
    explanation:
      '"Pragmatic" means dealing with problems in a practical, realistic way rather than following fixed theories. From Greek "pragma" (deed, action).',
    difficulty: 3,
    category: 'vocabulary',
  },
  {
    id: 'q-009',
    type: 'multiple_choice',
    question: 'Choose the correct form: "If I _____ you, I would apologize immediately."',
    options: ['am', 'was', 'were', 'be'],
    correctIndex: 2,
    explanation:
      'In second conditional (hypothetical), use "were" for all subjects (I/he/she/it). "If I were you" is grammatically correct (subjunctive mood).',
    difficulty: 3,
    category: 'grammar',
  },
  {
    id: 'q-010',
    type: 'multiple_choice',
    question: 'What does "articulate" mean as an adjective?',
    options: [
      'Unable to speak clearly',
      'Expressing ideas fluently and clearly',
      'Silent and reserved',
      'Overly complicated',
    ],
    correctIndex: 1,
    explanation:
      'As an adjective, "articulate" describes someone who expresses ideas clearly and effectively. As a verb, it means to express or pronounce clearly.',
    difficulty: 2,
    category: 'vocabulary',
  },
  {
    id: 'q-011',
    type: 'multiple_choice',
    question: 'Which phrase means "to reach an agreement after negotiation"?',
    options: [
      'Break a deal',
      'Strike a deal',
      'Lose a deal',
      'Miss a deal',
    ],
    correctIndex: 1,
    explanation:
      '"Strike a deal" is a common business idiom meaning to successfully reach an agreement. "Break a deal" means to violate an agreement.',
    difficulty: 2,
    category: 'business',
  },
  {
    id: 'q-012',
    type: 'multiple_choice',
    question: 'What does "ambiguous" mean?',
    options: [
      'Perfectly clear and obvious',
      'Open to more than one interpretation',
      'Completely false',
      'Extremely detailed',
    ],
    correctIndex: 1,
    explanation:
      '"Ambiguous" means unclear or having multiple possible meanings. From Latin "ambiguus" (moving in two directions). Ambiguous instructions can cause confusion.',
    difficulty: 2,
    category: 'vocabulary',
  },
];

// 카테고리별 문제 필터링 헬퍼
export function getQuestionsByCategory(category: MockQuestion['category']): MockQuestion[] {
  return MOCK_QUESTIONS.filter((q) => q.category === category);
}

// 세션용 랜덤 문제 선택 (실제 추천 알고리즘으로 교체 예정)
// TODO: 실제 서비스에서는 사용자 복습 큐 + 추천 엔진으로 교체
export function getSessionQuestions(count: number = 5): MockQuestion[] {
  const shuffled = [...MOCK_QUESTIONS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
