import BudgetSetting from '@/components/BudgetSetting';
import StoreList from '@/components/StoreList';
import { getStores } from '@/lib/api';
import styles from './page.module.css';

// [SSR] 요청이 올 때마다 서버에서 가게 목록을 새로 가져와 HTML을 만듭니다.
// 영업 여부와 배달팁은 자주 바뀌고, 검색엔진에도 노출되어야 하는 페이지라 SSR을 골랐습니다.
export const dynamic = 'force-dynamic';

export default async function HomePage() {
  // 서버 컴포넌트라서 useEffect 없이 await로 데이터를 바로 가져옵니다.
  const stores = await getStores();

  return (
    <>
      <section className={styles.hero}>
        <h1 className={styles.title}>오늘은 얼마 안에서 먹을까요?</h1>
        <p className={styles.subtitle}>예산을 정하면 결제금액이 예산 안인 가게만 모아 보여드려요.</p>
        <BudgetSetting />
      </section>

      {/* 목록은 서버에서 받은 데이터로 그리고, 필터와 정렬은 브라우저(클라이언트)에서 처리합니다. */}
      <StoreList stores={stores} />
    </>
  );
}
