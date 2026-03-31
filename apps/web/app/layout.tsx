import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'BattleLearn Admin',
  description: 'BattleLearn 관리자 대시보드',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body
        style={{
          margin: 0,
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          backgroundColor: '#0f0f0f',
          color: '#f0f0f0',
        }}
      >
        {children}
      </body>
    </html>
  );
}
