# BattleLearn (배틀런)

AI 기반 경쟁형 학습 플랫폼. 학습 결과 자체가 경쟁 자산이 되는 구조.

## 사전 조건

- **Node.js** >= 20.0.0
- **pnpm** >= 9.0.0 (`npm install -g pnpm@9`)
- **Docker** (로컬 PostgreSQL + Redis 실행용)

## 로컬 실행 가이드

### 1. 의존성 설치

```bash
pnpm install
```

### 2. 환경 변수 설정

```bash
cp .env.example .env
# apps/api/.env.example 도 복사
cp apps/api/.env.example apps/api/.env
```

`.env` 파일을 열어 `KAKAO_CLIENT_ID`, `KAKAO_CLIENT_SECRET` 등 실제 값으로 교체.

### 3. 데이터베이스 실행 (Docker)

```bash
docker-compose up -d
```

### 4. DB 스키마 생성 및 시드 데이터 삽입

```bash
pnpm db:migrate
pnpm db:seed
```

### 5. 전체 서비스 실행

```bash
pnpm dev
```

실행 후 확인:
- API: http://localhost:3001/health
- Web (Admin): http://localhost:3000
- Mobile: Expo DevTools (터미널 출력 참조)

## 앱 구조

```
battlelearn/
├── apps/
│   ├── api/          # Fastify API 서버 (port 3001)
│   ├── web/          # Next.js 15 관리자 웹 (port 3000)
│   └── mobile/       # React Native + Expo 사용자 앱
├── packages/
│   ├── domain/       # 공유 TypeScript 타입 (런타임 의존성 없음)
│   ├── db/           # Prisma 스키마 + 클라이언트
│   └── ui/           # 공유 UI 컴포넌트 (향후 사용)
└── docker-compose.yml
```

## 자주 쓰는 명령어

```bash
pnpm test           # 전체 테스트 실행
pnpm lint           # ESLint 검사
pnpm format         # Prettier 포매팅
pnpm db:studio      # Prisma Studio (DB GUI)
pnpm db:generate    # Prisma Client 재생성
```

## 핵심 제품 루프

1. 학습 → 2. 스킬카드 자산화 → 3. 1:1 배틀 → 4. 복습 큐 환류 → 반복
