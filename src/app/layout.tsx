import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Header from '@/components/Header';
import './globals.css';

// 모든 페이지가 공유하는 뼈대입니다. 페이지를 이동해도 Header는 다시 그려지지 않습니다.
export const metadata: Metadata = {
  title: '알뜰배달 | 예산 안에서 고르는 음식 주문',
  description: '가게를 고르기 전에 예상 결제금액을 먼저 보여주는 음식 주문 서비스',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
