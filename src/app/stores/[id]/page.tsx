import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AddToCartButton from '@/components/AddToCartButton';
import PriceBar from '@/components/PriceBar';
import { getStore } from '@/lib/api';
import { formatWon } from '@/lib/price';
import type { CartStoreInfo } from '@/types';
import styles from './store.module.css';

// [SSR] 메뉴의 품절 여부와 영업 상태는 실시간으로 바뀌므로 요청마다 새로 만듭니다.
export const dynamic = 'force-dynamic';

// Next.js 15부터 params는 Promise라서 await로 꺼내야 합니다.
type Props = { params: Promise<{ id: string }> };

// 가게마다 브라우저 탭 제목과 검색 결과 제목이 달라지도록 메타데이터를 만듭니다.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const store = await getStore(id);
  return { title: store ? `${store.name} | 알뜰배달` : '가게를 찾을 수 없어요 | 알뜰배달' };
}

export default async function StorePage({ params }: Props) {
  const { id } = await params;
  const store = await getStore(id);

  if (!store) notFound(); // not-found.tsx 화면으로 이동합니다.

  // 클라이언트 컴포넌트에는 금액 계산에 필요한 정보만 넘깁니다.
  const cartInfo: CartStoreInfo = {
    id: store.id,
    name: store.name,
    deliveryTip: store.deliveryTip,
    minOrder: store.minOrder,
    coupon: store.coupon,
  };

  return (
    <div>
      <section className={styles.header}>
        <span className={styles.emoji} aria-hidden="true">
          {store.emoji}
        </span>
        <h1 className={styles.name}>{store.name}</h1>
        <p className={styles.description}>{store.description}</p>

        <dl className={styles.info}>
          <div>
            <dt>평점</dt>
            <dd>
              ★ {store.rating} ({store.reviewCount.toLocaleString('ko-KR')})
            </dd>
          </div>
          <div>
            <dt>배달시간</dt>
            <dd>
              {store.deliveryTime[0]}~{store.deliveryTime[1]}분
            </dd>
          </div>
          <div>
            <dt>배달팁</dt>
            <dd>{formatWon(store.deliveryTip)}</dd>
          </div>
          <div>
            <dt>최소주문</dt>
            <dd>{formatWon(store.minOrder)}</dd>
          </div>
        </dl>
      </section>

      {store.coupon && (
        <p className={styles.coupon}>
          🎟️ {formatWon(store.coupon.minOrder)} 이상 담으면 {formatWon(store.coupon.amount)} 할인 쿠폰이 자동으로 적용돼요
        </p>
      )}

      {!store.isOpen && <p className={styles.closed}>지금은 영업 준비 중이에요. 메뉴만 둘러볼 수 있어요.</p>}

      <section aria-labelledby="menu-title">
        <h2 id="menu-title" className={styles.sectionTitle}>
          메뉴
        </h2>
        <ul className={styles.menuList}>
          {store.menus.map((menu) => (
            <li key={menu.id} className={styles.menuItem}>
              <div className={styles.menuText}>
                <p className={styles.menuName}>
                  {menu.name}
                  {menu.isRepresentative && <span className={styles.tag}>대표</span>}
                </p>
                {menu.description && <p className={styles.menuDescription}>{menu.description}</p>}
                <p className={styles.menuPrice}>{formatWon(menu.price)}</p>
              </div>
              <AddToCartButton store={cartInfo} menu={menu} disabled={!store.isOpen || Boolean(menu.isSoldOut)} />
            </li>
          ))}
        </ul>
      </section>

      {store.isOpen && <PriceBar store={cartInfo} />}
    </div>
  );
}
