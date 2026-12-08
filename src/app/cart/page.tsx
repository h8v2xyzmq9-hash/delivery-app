'use client';

// [CSR] 장바구니는 검색엔진에 노출될 필요가 없고, 수량 변경처럼 사용자 조작이 많습니다.
// 또 데이터가 브라우저의 localStorage에 있으므로 브라우저에서 그리는 것이 자연스럽습니다.

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useHydrated } from '@/hooks/useHydrated';
import { calcPriceSummary, formatWon } from '@/lib/price';
import { useBudgetStore } from '@/store/budgetStore';
import { useCartStore } from '@/store/cartStore';
import styles from './cart.module.css';

export default function CartPage() {
  const router = useRouter();
  const hydrated = useHydrated();
  const [ordering, setOrdering] = useState(false);

  const { store, items, increase, decrease, remove, clear } = useCartStore();
  const budget = useBudgetStore((state) => state.budget);

  if (!hydrated) {
    return (
      <p className="loading" role="status">
        장바구니를 불러오는 중이에요…
      </p>
    );
  }

  if (ordering) {
    return (
      <p className="loading" role="status">
        주문을 처리하는 중이에요…
      </p>
    );
  }

  if (!store || items.length === 0) {
    return (
      <div className="empty">
        <p>장바구니가 비어 있어요.</p>
        <Link href="/" className="button-primary">
          가게 둘러보기
        </Link>
      </div>
    );
  }

  const summary = calcPriceSummary(items, store);
  const canOrder = summary.minOrderRemaining === 0;
  const overBudget = budget !== null && summary.total > budget;
  const storeName = store.name;

  const handleOrder = () => {
    // 실제 결제는 하지 않고, 주문 완료 화면으로 금액만 넘깁니다.
    // ordering을 먼저 true로 바꿔, 장바구니를 비우는 순간 "비어 있어요" 화면이 깜빡이지 않게 합니다.
    setOrdering(true);
    router.push(`/order/complete?total=${summary.total}&store=${encodeURIComponent(storeName)}`);
    clear();
  };

  return (
    <section>
      <h1 className={styles.title}>장바구니</h1>
      <Link href={`/stores/${store.id}`} className={styles.storeLink}>
        {store.name} › 메뉴 더 담기
      </Link>

      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.menuId} className={styles.item}>
            <div>
              <p className={styles.itemName}>{item.name}</p>
              <p className={styles.itemPrice}>{formatWon(item.price * item.quantity)}</p>
            </div>
            <div className={styles.controls}>
              <button type="button" onClick={() => decrease(item.menuId)} aria-label={`${item.name} 수량 줄이기`}>
                −
              </button>
              <span aria-label={`수량 ${item.quantity}개`}>{item.quantity}</span>
              <button type="button" onClick={() => increase(item.menuId)} aria-label={`${item.name} 수량 늘리기`}>
                +
              </button>
              <button
                type="button"
                className={styles.remove}
                onClick={() => remove(item.menuId)}
                aria-label={`${item.name} 삭제`}
              >
                삭제
              </button>
            </div>
          </li>
        ))}
      </ul>

      <dl className={styles.summary}>
        <div>
          <dt>메뉴 금액</dt>
          <dd>{formatWon(summary.menuTotal)}</dd>
        </div>
        <div>
          <dt>배달팁</dt>
          <dd>+{formatWon(summary.deliveryTip)}</dd>
        </div>
        <div>
          <dt>쿠폰 할인</dt>
          <dd>−{formatWon(summary.discount)}</dd>
        </div>
        <div className={styles.total}>
          <dt>결제 예정 금액</dt>
          <dd>{formatWon(summary.total)}</dd>
        </div>
      </dl>

      <div className={styles.messages} aria-live="polite">
        {!canOrder && <p className={styles.warning}>최소주문금액까지 {formatWon(summary.minOrderRemaining)} 더 담아 주세요.</p>}
        {summary.couponRemaining > 0 && (
          <p className={styles.info}>{formatWon(summary.couponRemaining)} 더 담으면 쿠폰 할인을 받을 수 있어요.</p>
        )}
        {overBudget && budget !== null && (
          <p className={styles.warning}>설정한 예산보다 {formatWon(summary.total - budget)} 많아요.</p>
        )}
      </div>

      <button type="button" className="button-primary" disabled={!canOrder} onClick={handleOrder}>
        {formatWon(summary.total)} 주문하기
      </button>
    </section>
  );
}
