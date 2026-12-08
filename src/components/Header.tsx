'use client';

// 장바구니 개수는 브라우저의 상태(localStorage)를 읽어야 해서 클라이언트 컴포넌트로 만듭니다.

import Link from 'next/link';
import { useHydrated } from '@/hooks/useHydrated';
import { useCartStore } from '@/store/cartStore';
import styles from './Header.module.css';

export default function Header() {
  const hydrated = useHydrated();
  // 필요한 값만 골라 구독하면, 다른 값이 바뀌어도 Header는 다시 그려지지 않습니다.
  const count = useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          알뜰배달
        </Link>
        <nav className={styles.nav} aria-label="주요 메뉴">
          <Link href="/notice">공지사항</Link>
          <Link href="/cart" className={styles.cart}>
            장바구니
            {hydrated && count > 0 && (
              <span className={styles.badge}>
                {count}
                <span className="sr-only">개 담김</span>
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
