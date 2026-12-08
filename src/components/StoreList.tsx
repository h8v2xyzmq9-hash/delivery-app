'use client';

// 가게 목록 데이터는 서버(page.tsx)에서 받아오고,
// 카테고리·예산 필터와 정렬처럼 사용자가 누르는 기능만 이 클라이언트 컴포넌트에서 처리합니다.

import { useMemo, useState } from 'react';
import { useHydrated } from '@/hooks/useHydrated';
import { useBudgetStore } from '@/store/budgetStore';
import { CATEGORIES, type Category, type StoreSummary } from '@/types';
import StoreCard from './StoreCard';
import styles from './StoreList.module.css';

type CategoryFilter = '전체' | Category;
type SortOption = 'default' | 'fast' | 'cheap';

const CATEGORY_FILTERS: CategoryFilter[] = ['전체', ...CATEGORIES];

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'default', label: '기본순' },
  { value: 'fast', label: '배달 빠른순' },
  { value: 'cheap', label: '예상금액 낮은순' },
];

export default function StoreList({ stores }: { stores: StoreSummary[] }) {
  const hydrated = useHydrated();
  const savedBudget = useBudgetStore((state) => state.budget);
  const budget = hydrated ? savedBudget : null;

  const [category, setCategory] = useState<CategoryFilter>('전체');
  const [onlyInBudget, setOnlyInBudget] = useState(false);
  const [sort, setSort] = useState<SortOption>('default');

  // useMemo: 의존하는 값이 바뀔 때만 다시 계산해 불필요한 연산을 줄입니다.
  const visibleStores = useMemo(() => {
    let result = stores.filter((store) => category === '전체' || store.category === category);

    if (onlyInBudget && budget !== null) {
      result = result.filter((store) => store.expectedPrice !== null && store.expectedPrice <= budget);
    }

    // sort()는 원본 배열을 바꾸므로 복사본([...])을 정렬합니다.
    return [...result].sort((a, b) => {
      // 준비 중인 가게는 항상 아래로 보냅니다.
      if (a.isOpen !== b.isOpen) return Number(b.isOpen) - Number(a.isOpen);
      if (sort === 'fast') return a.deliveryTime[0] - b.deliveryTime[0];
      if (sort === 'cheap') return (a.expectedPrice ?? Infinity) - (b.expectedPrice ?? Infinity);
      return 0;
    });
  }, [stores, category, onlyInBudget, budget, sort]);

  return (
    <section aria-labelledby="store-list-title">
      <h2 id="store-list-title" className="sr-only">
        가게 목록
      </h2>

      <div className={styles.chips} role="group" aria-label="카테고리">
        {CATEGORY_FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            className={`${styles.chip} ${category === item ? styles.active : ''}`}
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className={styles.toolbar}>
        <button
          type="button"
          className={`${styles.chip} ${onlyInBudget ? styles.active : ''}`}
          aria-pressed={onlyInBudget}
          disabled={budget === null}
          title={budget === null ? '먼저 예산을 설정해 주세요' : undefined}
          onClick={() => setOnlyInBudget((prev) => !prev)}
        >
          예산 안의 가게만
        </button>

        <label className={styles.sort}>
          <span className="sr-only">정렬</span>
          <select value={sort} onChange={(event) => setSort(event.target.value as SortOption)}>
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className={styles.count} aria-live="polite">
        가게 {visibleStores.length}곳
      </p>

      {visibleStores.length === 0 ? (
        <p className="empty">조건에 맞는 가게가 없어요. 필터를 바꿔 보세요.</p>
      ) : (
        <ul className={styles.list}>
          {visibleStores.map((store) => (
            <StoreCard key={store.id} store={store} budget={budget} />
          ))}
        </ul>
      )}
    </section>
  );
}
