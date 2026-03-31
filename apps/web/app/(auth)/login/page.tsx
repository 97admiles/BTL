/**
 * apps/web/app/(auth)/login/page.tsx
 *
 * Admin login placeholder UI.
 * Sprint 0: static UI only — no auth logic.
 * Sprint 1: wire up JWT + Kakao OAuth backend.
 *
 * Note: The (auth) route group does not add a path segment.
 * This page is accessible at /login.
 */

export default function LoginPage() {
  return (
    <main
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '400px',
          padding: '2.5rem',
          backgroundColor: '#1a1a1a',
          borderRadius: '16px',
          border: '1px solid #2a2a2a',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700 }}>
            관리자 로그인
          </h2>
          <p style={{ margin: '0.5rem 0 0', color: '#888', fontSize: '0.9rem' }}>
            BattleLearn 관리자 전용
          </p>
        </div>

        {/* TODO Sprint 1: replace with real form + Kakao OAuth or admin password login */}
        <div
          style={{
            padding: '1rem',
            backgroundColor: '#2a2a2a',
            borderRadius: '8px',
            fontSize: '0.85rem',
            color: '#666',
          }}
        >
          Sprint 1에서 인증 로직이 추가됩니다.
        </div>

        <button
          disabled
          style={{
            padding: '0.75rem',
            backgroundColor: '#FEE500',
            color: '#000',
            border: 'none',
            borderRadius: '8px',
            fontWeight: 600,
            fontSize: '1rem',
            cursor: 'not-allowed',
            opacity: 0.5,
          }}
        >
          카카오로 로그인 (준비 중)
        </button>
      </div>
    </main>
  );
}
