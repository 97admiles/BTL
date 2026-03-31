---
name: Project: BattleLearn Sprint 0
description: 모노레포 스캐폴딩 완료 상태 — 구조, 포트, 핵심 결정사항
type: project
---

Sprint 0 구현 완료 (2026-03-31).

**Why:** pnpm install && pnpm dev 한 명령으로 API/Web/Mobile 동시 실행 가능한 모노레포 구축이 목표.

**구조:**
- apps/api — Fastify, port 3001
- apps/web — Next.js 15 App Router, port 3000
- apps/mobile — Expo SDK 51 + Expo Router
- packages/domain — 순수 타입 패키지 (런타임 의존성 없음)
- packages/db — Prisma 5 + PostgreSQL 15
- packages/ui — 공유 UI 컴포넌트 placeholder

**핵심 결정사항:**
- UserProvider 별도 테이블로 multi-provider 인증 구조 (MVP: 카카오만, Google/Apple 확장 용이)
- Battle.mode에 'realtime' placeholder 보존 (MVP는 async만 사용)
- isApproved 규칙: Question 생성 시 기본값 false, 코드 주석으로 명시
- Prisma Client는 싱글턴 패턴 (hot-reload 안전)
- auth 플러그인은 per-route opt-in 방식 (global hook 금지)
- vitest.config.ts는 루트에서 packages/* 테스트만 포함

**How to apply:** 향후 스프린트에서 이 구조와 포트 번호를 기준으로 설계.
