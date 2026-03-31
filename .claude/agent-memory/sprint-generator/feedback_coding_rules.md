---
name: Feedback: Coding Rules
description: BattleLearn 절대 코딩 규칙 — TypeScript strict, domain 순수성, isApproved 규칙
type: feedback
---

**규칙:** TypeScript strict mode, `any` 타입 사용 절대 금지.
**Why:** CLAUDE.md Section 17 명시. 학습 정확성이 중요한 서비스에서 타입 안전성은 비타협적 요건.
**How to apply:** ESLint에 no-explicit-any: error 설정. 모든 생성 코드에서 any 사용 시 블로커 처리.

---

**규칙:** packages/domain은 런타임 의존성 없는 순수 타입 패키지여야 함.
**Why:** 모바일/웹/API 모두가 import하는 공통 패키지이므로 번들 사이즈와 사이드 이펙트가 없어야 함.
**How to apply:** domain/package.json에 dependencies 항목 추가 금지. devDependencies만 허용.

---

**규칙:** 모든 도메인 타입은 packages/domain에서만 정의. 앱에서 중복 정의 금지.
**Why:** CLAUDE.md Section 17 — 상수/타입/스키마 중복 정의 금지.
**How to apply:** 앱 코드에서 타입 정의 발견 시 domain으로 이동 제안.

---

**규칙:** isApproved가 false인 Question은 사용자 API에 절대 노출 금지.
**Why:** AI 생성 콘텐츠 무검수 확정 금지 원칙 (CLAUDE.md Section 7, 16).
**How to apply:** 사용자 API 라우트에서 Question 조회 시 항상 where: { isApproved: true } 조건 필수.

---

**규칙:** Battle.mode에 'realtime' placeholder 보존. 제거 금지.
**Why:** MVP는 async만 구현하지만 향후 WebSocket 모드 확장을 위해 타입과 스키마에 미리 정의.
**How to apply:** BattleMode 타입과 Prisma enum 모두에 'realtime' 유지.
