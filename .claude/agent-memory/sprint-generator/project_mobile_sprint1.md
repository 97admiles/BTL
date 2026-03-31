---
name: BattleLearn 모바일 앱 Sprint 1 완료 상태
description: 모바일 앱 6개 화면 UI 목업 완성 상태 — 구조, 컴포넌트, mock 데이터 위치 요약
type: project
---

모바일 앱 (`apps/mobile`) 6개 핵심 화면이 완전히 구현된 상태 (2026-03-31 기준).

**구현 화면:**
- 홈 (`app/(tabs)/index.tsx`) — 미션, 통계, 복습 요약, 최근 카드
- 학습 (`app/(tabs)/study.tsx`) — 추천 학습, 세션 타입 선택, 카테고리 진행률
- 카드 (`app/(tabs)/cards.tsx`) — 그리드 목록, 정렬, 상세 모달
- 배틀 (`app/(tabs)/battle.tsx`) — 진행 배틀/기록 탭 + 랭킹 탭
- 프로필 (`app/(tabs)/profile.tsx`) — 통계, 히트맵, 스트릭
- 복습/리포트 (`app/review/index.tsx`) — 약점 분석 + 복습 큐

**단방향 플로우:**
- 학습 탭/홈 → `/study/session` → 세션 완료 결과
- 배틀 탭/홈 → `/battle/arena` → 배틀 결과 → `/review`
- 홈/학습 탭 → `/review` (복습 큐)

**Mock 데이터 위치:** `constants/` 폴더 (mock-user, mock-cards, mock-questions, mock-battles, mock-review)

**UI 컴포넌트:** `components/ui/` (Button, Badge, Card), `components/home/`, `components/study/`, `components/battle/`, `components/cards/`

**Why:** Expo + React Native 목업 앱, 인증/DB/API 없이 mock 데이터만 사용.

**How to apply:** 새 화면 추가 시 위 컴포넌트와 Colors 토큰을 반드시 재사용. mock 데이터는 constants/에 추가.
