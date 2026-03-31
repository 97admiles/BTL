export default function HomePage() {
  return (
    <main
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        gap: '1.5rem',
      }}
    >
      <h1 style={{ fontSize: '2.5rem', fontWeight: 700, margin: 0 }}>
        BattleLearn Admin
      </h1>
      <p style={{ color: '#888', margin: 0 }}>
        Sprint 0 — 모노레포 스캐폴딩 완료
      </p>
      <a
        href="/login"
        style={{
          padding: '0.75rem 2rem',
          backgroundColor: '#FEE500',
          color: '#000',
          borderRadius: '8px',
          textDecoration: 'none',
          fontWeight: 600,
        }}
      >
        관리자 로그인
      </a>
    </main>
  );
}
