/**
 * constants/mock-cards.ts
 *
 * Mock 스킬카드 데이터.
 * 스킬카드는 단순 UI 컬렉션이 아닌 학습 자산 모델이다.
 * power/defense는 masteryRate에 따라 스케일링됨 (domain 규칙 반영).
 *
 * TODO: 실제 서비스에서는 학습 세션 완료 후 서버가 생성/업데이트.
 */

export interface MockSkillCard {
  id: string;
  name: string;
  emoji: string;
  level: 1 | 2 | 3 | 4 | 5;
  power: number;
  defense: number;
  /** 숙련도 0-100 (domain의 masteryRate 0.0-1.0을 % 표시용으로 변환) */
  masteryRate: number;
  questionCategory: 'vocabulary' | 'grammar' | 'reading' | 'business';
  acquiredAt: string;
  description: string;
}

export const MOCK_CARDS: MockSkillCard[] = [
  {
    id: 'card-001',
    name: 'Vocab Knight',
    emoji: '⚔️',
    level: 3,
    power: 72,
    defense: 58,
    masteryRate: 85,
    questionCategory: 'vocabulary',
    acquiredAt: '2026-03-20',
    description: '어휘력으로 상대를 제압하는 기사. 고급 영단어에 강하다.',
  },
  {
    id: 'card-002',
    name: 'Grammar Guard',
    emoji: '🛡️',
    level: 2,
    power: 45,
    defense: 78,
    masteryRate: 72,
    questionCategory: 'grammar',
    acquiredAt: '2026-03-18',
    description: '철벽 같은 문법 방어력. 오류를 허용하지 않는 수호자.',
  },
  {
    id: 'card-003',
    name: 'Word Wizard',
    emoji: '🧙',
    level: 4,
    power: 88,
    defense: 62,
    masteryRate: 92,
    questionCategory: 'vocabulary',
    acquiredAt: '2026-03-15',
    description: '희귀 어휘를 마법처럼 구사하는 마법사. 최상위 공격력.',
  },
  {
    id: 'card-004',
    name: 'Business Titan',
    emoji: '💼',
    level: 2,
    power: 55,
    defense: 50,
    masteryRate: 68,
    questionCategory: 'business',
    acquiredAt: '2026-03-22',
    description: '비즈니스 영어에 특화된 전문가. 협상과 이메일의 달인.',
  },
  {
    id: 'card-005',
    name: 'Reading Ranger',
    emoji: '🏹',
    level: 1,
    power: 32,
    defense: 38,
    masteryRate: 45,
    questionCategory: 'reading',
    acquiredAt: '2026-03-25',
    description: '지문 독해에 특화된 레인저. 아직 성장 중이다.',
  },
  {
    id: 'card-006',
    name: 'Syntax Samurai',
    emoji: '🥷',
    level: 3,
    power: 68,
    defense: 71,
    masteryRate: 80,
    questionCategory: 'grammar',
    acquiredAt: '2026-03-10',
    description: '문장 구조를 꿰뚫는 사무라이. 균형 잡힌 능력치.',
  },
  {
    id: 'card-007',
    name: 'Phrase Phoenix',
    emoji: '🦅',
    level: 2,
    power: 60,
    defense: 42,
    masteryRate: 74,
    questionCategory: 'vocabulary',
    acquiredAt: '2026-03-12',
    description: '숙어와 관용구의 불사조. 이디엄에 특화되어 있다.',
  },
  {
    id: 'card-008',
    name: 'Context Clue Cat',
    emoji: '🐱',
    level: 1,
    power: 28,
    defense: 33,
    masteryRate: 40,
    questionCategory: 'reading',
    acquiredAt: '2026-03-28',
    description: '문맥에서 의미를 파악하는 고양이. 독해 입문 카드.',
  },
  {
    id: 'card-009',
    name: 'Tense Dragon',
    emoji: '🐉',
    level: 5,
    power: 95,
    defense: 85,
    masteryRate: 97,
    questionCategory: 'grammar',
    acquiredAt: '2026-02-28',
    description: '모든 시제를 완벽히 지배하는 드래곤. 최강 카드 중 하나.',
  },
  {
    id: 'card-010',
    name: 'Memo Monk',
    emoji: '🧘',
    level: 3,
    power: 62,
    defense: 66,
    masteryRate: 78,
    questionCategory: 'vocabulary',
    acquiredAt: '2026-03-05',
    description: '반복 학습으로 단어를 완전히 내면화한 수도자.',
  },
  {
    id: 'card-011',
    name: 'Email Elf',
    emoji: '🧝',
    level: 2,
    power: 50,
    defense: 55,
    masteryRate: 66,
    questionCategory: 'business',
    acquiredAt: '2026-03-19',
    description: '비즈니스 이메일의 달인. 공손하지만 치명적.',
  },
  {
    id: 'card-012',
    name: 'Root Hunter',
    emoji: '🔍',
    level: 4,
    power: 82,
    defense: 70,
    masteryRate: 89,
    questionCategory: 'vocabulary',
    acquiredAt: '2026-03-01',
    description: '어원을 파고드는 사냥꾼. 처음 보는 단어도 유추한다.',
  },
];

// 레벨 내림차순 정렬
export function sortCardsByLevel(cards: MockSkillCard[]): MockSkillCard[] {
  return [...cards].sort((a, b) => b.level - a.level || b.masteryRate - a.masteryRate);
}

// 최근 획득순 정렬
export function sortCardsByDate(cards: MockSkillCard[]): MockSkillCard[] {
  return [...cards].sort(
    (a, b) => new Date(b.acquiredAt).getTime() - new Date(a.acquiredAt).getTime(),
  );
}
