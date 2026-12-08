'use client';

// 이 서비스의 핵심 기능: 메뉴를 담는 즉시 최종 결제금액과 최소주문까지 남은 금액을 보여줍니다.
// 사용자가 장바구니까지 가 봐야 금액을 알 수 있던 불편함을 해결하려고 만든 컴포넌트입니다.

import Link from 'next/link';
import { useHydrated } from '@/hooks/useHydrated';
import { calcPriceSummary, formatWon } from '@/lib/price';
import { useBudgetStore } from '@/store/budgetStore';
import { useCartStore } from '@/store/cartStore';
import type { CartStoreInfo } from '@/types';
import styles from './PriceBar.module.css';

export default function PriceBar({ store }: { store: CartStoreInfo }) {
  const hydrated = useHydrated();
  const cartStoreId = useCartStore((state) => state.store?.id);
  const items = useCartStore((state) => state.items);
  const budget = useBudgetStore((state) => state.budget);

  // 장바구니에 다른 가게 메뉴가 담겨 있으면 이 가게 기준으로는 빈 장바구니로 봅니다.
  const myItems = hydrated && cartStoreId === store.id ? items : [];
  const summary = calcPriceSummary(myItems, store);
  const overBudget = hydrated && budget !== null && myItems.length > 0 && summary.total > budget;

  let status = '주문할 수 있어요';
  if (summary.minOrderRemaining > 0) status = `최소주문까지 ${formatWon(summary.minOrderRemaining)} 남음`;
  else if (summary.couponRemaining > 0) status = `${formatWon(summary.couponRemaining)} 더 담으면 쿠폰 할인`;

  return (
    <aside className={styles.bar} aria-label="예상 결제금액">
      <div className={styles.inner}>
        {myItems.length === 0 ? (
          <p className={styles.empty}>메뉴를 담으면 예상 결제금액을 바로 보여드려요.</p>
        ) : (
          <>
            <dl className={styles.rows} aria-live="polite">
              <div>
                <dt>메뉴</dt>
                <dd>{formatWon(summary.menuTotal)}</dd>
              </div>
              <div>
                <dt>배달팁</dt>
                <dd>+{formatWon(summary.deliveryTip)}</dd>
              </div>
              <div>
                <dt>할인</dt>
                <dd>−{formatWon(summary.discount)}</dd>
              </div>
              <div className={styles.total}>
                <dt>예상 결제</dt>
                <dd>{formatWon(summary.total)}</dd>
              </div>
            </dl>

            <p className={`${styles.status} ${summary.minOrderRemaining > 0 ? styles.warn : ''}`}>{status}</p>
            {overBudget && budget !== null && (
              <p className={styles.budget}>예산보다 {formatWon(summary.total - budget)} 많아요</p>
            )}

            <Link href="/cart" className="button-primary">
              장바구니 보기
            </Link>
          </>
        )}
      </div>
    </aside>
  );
}
