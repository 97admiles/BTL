---
name: Sprint 0 Mobile - BattleLearn 모바일 앱
description: Sprint 0-Mobile 평가 컨텍스트 — 화면 구조, mock 데이터 현황, 발견된 반복 패턴
type: project
---

Sprint 0-Mobile 평가 완료 (2026-03-31). 결과: PASS WITH ISSUES.

핵심 루프 화면 9개 모두 구현됨. TypeScript 오류 없음. DB/API 의존성 없음.

**발견된 반복 패턴:**
- battle.tsx HP 표시 역할 혼동: MOCK_ACTIVE_BATTLES에서 user-001이 defender인지 challenger인지 배틀마다 다름. 하지만 "나" HP를 항상 defender.hp로 표시 → battle-002에서 "나"가 실제로 defender이므로 우연히 맞지만, 구조상 취약함.
- 아레나(arena.tsx) 배틀 결과 조건: `phase === 'battle_end' || isPlayerWin || isPlayerLoss` — isPlayerWin/isPlayerLoss가 phase 전환 전에 참이 되면 결과 화면이 중간 턴 중에도 렌더링될 수 있음.
- session.tsx cardsEarned 계산이 correctCount와 동일 — "카드 획득" 개념이 단순 정답 수로 처리됨. 실제 도메인 룰과 불일치.

**Why:** Sprint 0는 mock UI 검증이라 허용 가능한 수준이나, Sprint 1 이후 실제 배틀 엔진 연동 시 HP 역할 판단 로직을 반드시 수정해야 함.
**How to apply:** 배틀 화면 평가 시 HP 역할(challenger/defender vs 나/상대) 매핑을 항상 확인할 것.
