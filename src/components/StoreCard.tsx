import Link from 'next/link';
import { formatWon } from '@/lib/price';
import type { StoreSummary } from '@/types';
import styles from './StoreCard.module.css';

interface Props {
  store: StoreSummary;
  budget: number | null;
}

// 상태나 이벤트가 없는 "보여주기 전용" 컴포넌트입니다.
// props만 받아 그리기 때문에 어디서든 재사용하기 쉽습니다.
export default function StoreCard({ store, budget }: Props) {
  const overBudget = budget !== null && store.expectedPrice !== null && store.expectedPrice > budget;

  return (
    <li>
      <Link href={`/stores/${store.id}`} className={`${styles.card} ${store.isOpen ? '' : styles.closed}`}>
        <div className={styles.thumb} aria-hidden="true">
          {store.emoji}
        </div>

        <div className={styles.body}>
          <div className={styles.titleRow}>
            <h3 className={styles.name}>{store.name}</h3>
            {!store.isOpen && <span className={styles.closedTag}>준비중</span>}
          </div>

          <p className={styles.meta}>
            ★ {store.rating} ({store.reviewCount.toLocaleString('ko-KR')}) · {store.deliveryTime[0]}~
            {store.deliveryTime[1]}분
          </p>
          <p className={styles.meta}>
            배달팁 {formatWon(store.deliveryTip)} · 최소주문 {formatWon(store.minOrder)}
          </p>

          {store.expectedPrice !== null && (
            <p className={`${styles.badge} ${overBudget ? styles.over : ''}`}>
              예상 {formatWon(store.expectedPrice)}
              <span className={styles.basis}> · {store.representativeMenu} 기준</span>
              {overBudget && <strong className={styles.overText}> · 예산 초과</strong>}
            </p>
          )}
        </div>
      </Link>
    </li>
  );
}
