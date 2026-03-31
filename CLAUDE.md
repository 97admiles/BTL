# BattleLearn Project CLAUDE.md

## 0. Mission
항상 한국어로 답변해줘
BattleLearn(배틀런)은 영어 중심의 경쟁형 학습 서비스다.
핵심은 단순 문제풀이 앱이 아니라 학습 → 자산화(스킬카드) → 1:1 배틀 → 재학습이 반복되는 제품 루프를 구현하는 것이다.

## 1. Absolute Rules
- 추측으로 기술 스택, API, DB 스키마, 실행 명령어를 만들지 말 것. 먼저 레포를 읽고 확인할 것.
- 큰 변경 전에는 반드시 Plan Mode로 작업 구조, 영향 범위, 위험 요소를 먼저 정리할 것.
- MVP 범위를 임의로 넓히지 말 것.
- 초기 제품 목표를 흐리는 기능 추가를 금지한다.
- 학습 정확성과 신뢰성이 중요한 서비스이므로 AI 생성 결과를 그대로 정답 데이터로 확정하지 말 것.
- 배틀런의 본질은 “게임을 붙인 학습”이 아니라 “학습 결과 자체가 경쟁 자산이 되는 구조”임을 유지할 것.
- 루트 claude.md는 짧게 유지하고, 상세 내용은 docs/ 또는 skills/ 문서를 참조하는 lazy-loading 방식으로 운영할 것.
- 기존 파일을 수정할 때는 현재 구조와 네이밍을 먼저 존중하고, 이유 없는 전면 재작성은 금지한다.
- 구현과 평가는 분리한다. 생성 에이전트가 자기 결과를 최종 승인하지 말 것.
- 불확실한 요구사항은 “확실하지 않음”으로 표시하고, 레포/문서/코드에서 근거를 찾은 뒤 진행할 것.

## 2. Product Context
- 서비스명: BattleLearn(배틀런)
- 범주: AI 기반 경쟁형 학습 플랫폼 / 게임형 에듀테크 서비스
- 산출물 목표: 모바일 앱 1개 + 웹사이트 1개
- 핵심 대상: 20대 대학생, 취업준비생, 사회초년생
- 초기 과목 전략: 영어 중심 MVP
- 중기 확장: 일본어, 중국어 등 인접 언어
- 장기 확장: 역사, 수학, 과학, 자격증 기초과목 등 정답 판별이 비교적 명확한 과목

## 3. Core Product Loop
BattleLearn의 핵심 루프는 아래와 같다.
1. 사용자는 짧은 문제 세션으로 학습한다.
2. 학습 결과는 스킬카드 형태의 자산으로 전환된다.
3. 사용자는 자신이 확보한 카드로 1:1 배틀을 수행한다.
4. 배틀에서 드러난 취약 카드, 오답 유형, 약점 영역은 복습 큐로 환류된다.
5. 사용자는 다시 학습하고 카드를 강화한다.

모든 기능 제안과 구현은 이 루프를 강화하는지 기준으로 판단한다.

## 4. MVP Scope (In Scope)
초기 MVP에서 우선 구현할 범위:
- 영어 중심 학습 콘텐츠
- 사용자별 문제 추천
- 복습 큐
- 스킬카드 생성 및 관리
- 1:1 배틀
- 티어 / 랭킹
- 기본 학습 리포트
- 사용자 앱 핵심 화면
- 관리자 웹의 최소 운영 기능

## 5. Out of Scope (Do Not Add by Default)
초기 MVP에서 기본 제외:
- 음성 인식 고도화
- 다과목 동시 확장
- 복잡한 멀티배틀
- 과도한 스토리 모드
- 대규모 기관용 기능 전체
- AI가 무검수로 문제/정답을 확정하는 구조
- 학습 루프와 무관한 장식성 기능 남발

## 6. Learning Design Principles
BattleLearn은 아래 학습 원리를 제품 구조에 반영한다.
- Retrieval Practice: 다시 떠올리게 만드는 회상 연습
- Spaced Practice: 적절한 시점에 다시 보게 만드는 분산 복습

복습 큐는 단순히 많이 푸는 구조가 아니라,
- 정답률
- 오답 유형
- 최근 노출 이력
- 배틀 결과
를 반영해 우선순위를 조정해야 한다.

배틀은 승패만을 위한 기능이 아니라 학습 복귀를 유도하는 동기 장치로 설계한다.

## 7. AI Usage Rules
AI는 제품의 핵심 보조 엔진이지만, 초기에는 검수형 하이브리드 원칙을 따른다.

허용:
- 문제 추천
- 난이도 조정
- 복습 우선순위화
- 유사문항 초안 생성
- 해설 보조
- 행동 데이터 기반 개인화

금지:
- 검수 없이 AI가 직접 정답 데이터셋을 확정
- 근거 없는 난이도 판정
- 사용자에게 잘못된 학습 내용을 사실처럼 노출

문제 정확성과 신뢰성이 최우선이다.

## 8. Business Model Context
수익화는 아래 축을 우선 고려한다.
- 시즌패스
- 카드 / 프로필 커스터마이징
- 프리미엄 학습 리포트
- 시험 / 목적형 심화 문제팩

원칙:
- 실력을 돈으로 사는 Pay-to-Win 구조 금지
- 유료화는 학습 지속성, 몰입, 표현 욕구, 운영 효율을 강화하는 방향으로 설계
- 배틀 관련 유료 기능은 경쟁 편의와 몰입 경험 보조 수준으로 제한

중장기적으로 B2B 확장 가능:
- 클래스 리그
- 참여율 대시보드
- 상담용 리포트
- 기관 운영 기능

## 9. Success Metrics
초기 제품 적합도 판단 시 우선 지표:
- 재방문율
- 복습 재진입률
- 배틀 참여율
- 카드 획득 이후 학습 지속률
- 유료 기능 전환율

다운로드 수보다 실제 사용 루프 검증을 더 중요하게 본다.

## 10. Team Context
현재 역할 맥락:
- 대표: 서비스 기획, 제품 구조 설계, 사업화 전략 총괄
- AI/백엔드: 추천 엔진, 복습 시스템, 배틀 로직, 데이터 구조
- 프론트엔드/앱·웹: 사용자 앱, 관리자 웹, 핵심 화면 구현
- 콘텐츠: 문제은행 정제, 학습 흐름 설계, 해설 품질
- 디자인/운영: UX, 커뮤니티 운영, 피드백 반영

기능 설계 시 위 역할 분담을 존중하라.

## 11. Agent Workflow
이 프로젝트에서는 역할 분리 원칙을 따른다.

### Planner
사용 시점:
- 신규 기능
- 큰 리팩터링
- 아키텍처 변경
- 범위가 큰 작업

책임:
- 무엇을 만들지 정의
- 범위 / 비범위 / 위험 / 의존성 정리
- 스프린트 단위 계약 작성

### Generator
사용 시점:
- 승인된 스프린트 구현
- 명확한 범위의 기능 추가
- 버그 수정
- UI/로직 구현

책임:
- 현재 스프린트만 구현
- 불필요한 범위 확장 금지
- 변경 파일, 실행 방법, 제한 사항 명확히 기록

### Evaluator
사용 시점:
- Generator 결과 검증
- 핵심 흐름 테스트
- UI/UX 점검
- 회귀 확인

책임:
- 실제 동작 기준으로 PASS/FAIL 판단
- 코드 외형이 아니라 실행 결과를 검증
- 발견한 문제를 severity별로 정리

## 12. Planning First Rule
구조적 변경, 핵심 도메인 로직, 대규모 UI 작업은 반드시 아래 순서로 진행한다.
1. 문제 정의
2. 영향 범위 파악
3. 관련 파일 조사
4. 구현 계획 제시
5. 사용자 승인 또는 기준 확정
6. 구현
7. 검증

생각 없이 바로 코드부터 쓰지 말 것.

## 13. Repo Discovery Rules
기술 스택은 사전 가정하지 않는다.
반드시 아래 순서로 레포를 먼저 탐색한다.
- README.md
- package.json / pnpm-workspace.yaml / yarn.lock / bun.lock / package-lock.json
- tsconfig.json / jsconfig.json
- app/, src/, web/, mobile/, admin/ 등의 엔트리 구조
- prisma/, drizzle/, supabase/, firebase/, db/, migrations/
- test 관련 설정 파일
- lint / format 설정 파일
- CI 설정 파일
- docs/ 폴더
- .claude/ 폴더

실행 명령어는 추측하지 말고 실제 스크립트만 사용한다.

## 14. Suggested Lazy-Loaded Docs
루트 claude.md에 모든 것을 쓰지 말고 아래 문서를 참고 구조로 유지하라.

권장 문서:
- docs/product/overview.md
- docs/product/core-loop.md
- docs/product/mvp-scope.md
- docs/product/domain-terms.md
- docs/architecture/system-overview.md
- docs/architecture/data-flow.md
- docs/architecture/battle-engine.md
- docs/architecture/review-queue.md
- docs/architecture/recommendation-engine.md
- docs/content/content-quality-rules.md
- docs/ops/metrics.md
- docs/ops/release-checklist.md
- docs/testing/test-strategy.md
- docs/testing/e2e-critical-flows.md

## 15. Skills Folder Strategy
반복 작업은 단일 프롬프트가 아니라 skill 폴더로 분리하는 것을 우선한다.

권장 skills:
- .claude/skills/feature-planning/
- .claude/skills/battle-loop-implementation/
- .claude/skills/review-queue-tuning/
- .claude/skills/content-quality-review/
- .claude/skills/admin-dashboard-task/
- .claude/skills/e2e-validation/

각 skill은 아래 구조를 권장:
- skill.md
- references/
- assets/
- scripts/

## 16. Gotchas
반복 실수는 반드시 누적 기록한다.
예시:
- 배틀 승패 로직보다 “배틀 후 복습 환류”가 더 중요한 핵심 가치임
- 카드 시스템은 단순 UI 컬렉션이 아니라 학습 자산 모델임
- 추천 로직은 engagement만 높이면 안 되고 학습 정확성도 유지해야 함
- AI 생성 콘텐츠는 초안일 뿐, 검수 없는 정답 확정 금지
- MVP 단계에서 언어 확장보다 영어 핵심 루프 검증이 우선
- 관리자 기능은 운영 검증에 필요한 최소 범위부터

## 17. Coding Conventions
실제 레포 컨벤션을 우선 따르되, 기본 원칙은 아래와 같다.
- 함수/모듈 이름은 역할이 드러나게 작성
- 한 파일에 여러 책임을 몰아넣지 말 것
- 도메인 로직과 UI 로직을 가능한 분리할 것
- 복습 큐, 추천, 배틀 판정 등 핵심 로직은 테스트 가능한 단위로 분리
- 상수/타입/스키마를 중복 정의하지 말 것
- 매직넘버 금지
- 주석은 “무엇을 하는지”보다 “왜 이렇게 하는지”를 중심으로 작성
- 복잡한 알고리즘, 점수 계산, 우선순위 규칙은 반드시 설명 주석을 남길 것
- 에러 메시지는 디버깅 가능하게 작성할 것
- 사용자 메시지와 내부 로그 메시지를 구분할 것

## 18. Testing Rules
특히 아래는 우선 테스트 대상이다.
- 문제 추천 결과
- 복습 큐 우선순위
- 카드 생성 / 강화 / 상태 반영
- 배틀 진입 / 진행 / 결과 반영
- 배틀 후 복습 환류
- 티어 / 랭킹 반영
- 유료 기능 접근 제어
- 관리자 웹의 운영 핵심 흐름

가능하면 단위 테스트 + 통합 테스트 + E2E를 조합한다.

## 19. UI/UX Rules
BattleLearn UI는 두 축을 함께 만족해야 한다.
- 교육 서비스의 신뢰감
- 게임형 서비스의 몰입감

원칙:
- 학습 흐름을 방해하는 과한 장식 금지
- 카드/배틀 UI는 성취감과 전략감을 느끼게 설계
- 랭킹/보상은 자극적이기보다 재도전 동기를 주는 방향
- 사용자가 “게임만 했다”가 아니라 “실제로 성장했다”를 체감하게 할 것
- 모바일 기준으로 짧은 세션, 빠른 피드백, 명확한 상태 변화가 중요

## 20. Triggers
사용자 요청에 아래 키워드가 나오면 대응 흐름을 따른다.

- “스프린트 계획”
  -> Planner 모드로 목표 / 범위 / 위험 / 산출물 / 수용기준 작성

- “핵심 루프 점검”
  -> 현재 기능이 학습→자산화→배틀→재학습 루프를 강화하는지 평가

- “MVP 범위 검토”
  -> in-scope / out-of-scope로 분리

- “배틀 로직 검증”
  -> 승패 / 보상 / 복습 환류 / 밸런스 기준 점검

- “복습 큐 튜닝”
  -> retrieval practice / spaced practice 관점에서 우선순위 재설계

- “유료화 검토”
  -> Pay-to-Win 여부와 학습 효용 훼손 여부부터 점검

## 21. CLAUDE.md Maintenance
- 이 파일은 300줄 안팎으로 유지
- 세부 정책은 docs/ 또는 skills/로 이동
- 새 규칙이 생기면 기존 구조에 병합
- 중복 문장을 늘리기보다 참조 경로를 정리
- 프로젝트 상황이 바뀌면 MVP 범위 / 비범위 / gotchas를 우선 갱신