import type { Metadata } from 'next';
import Link from 'next/link';
import { formatWon } from '@/lib/price';

export const metadata: Metadata = {
  title: '주문 완료 | 알뜰배달',
};

// Next.js 15부터 searchParams도 Promise라서 await로 꺼냅니다.
// searchParams를 쓰는 페이지는 자동으로 요청마다 만들어집니다(SSR).
type Props = { searchParams: Promise<{ total?: string; store?: string }> };

export default async function OrderCompletePage({ searchParams }: Props) {
  const { total, store } = await searchParams;
  const amount = Number(total);

  return (
    <div className="empty">
      <p style={{ fontSize: 40 }} aria-hidden="true">
        🎉
      </p>
      <h1 style={{ fontSize: 22, color: 'var(--text)' }}>주문이 접수됐어요</h1>
      {store && <p>{store}</p>}
      {Number.isFinite(amount) && amount > 0 && <p>결제 예정 금액 {formatWon(amount)}</p>}
      <p style={{ fontSize: 13 }}>포트폴리오용 예시 서비스라 실제 주문과 결제는 이루어지지 않아요.</p>
      <Link href="/" className="button-primary">
        홈으로 가기
      </Link>
    </div>
  );
}
