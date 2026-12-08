import { NOTICES } from '@/data/notices';
import { STORES } from '@/data/stores';
import type { Notice, Store, StoreSummary } from '@/types';
import { calcExpectedPrice, getRepresentativeMenu } from './price';

// 데이터를 가져오는 함수는 모두 이 파일에 모읍니다.
// 실제 서비스라면 여기서 fetch('https://백엔드주소/stores')처럼 API를 호출합니다.
// 지금은 백엔드가 없으므로 예시 데이터를 쓰고, 네트워크 지연만 흉내 냅니다.

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

function toSummary(store: Store): StoreSummary {
  // 목록에는 메뉴 전체가 필요 없으므로 menus는 빼고 나머지만 남깁니다.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { menus, ...rest } = store;
  return {
    ...rest,
    representativeMenu: getRepresentativeMenu(store)?.name ?? null,
    expectedPrice: calcExpectedPrice(store),
  };
}

export async function getStores(): Promise<StoreSummary[]> {
  await delay(300);
  // 영업 중인 가게를 먼저 보여줍니다.
  return STORES.map(toSummary).sort((a, b) => Number(b.isOpen) - Number(a.isOpen));
}

export async function getStore(id: string): Promise<Store | null> {
  await delay(300);
  return STORES.find((store) => store.id === id) ?? null;
}

export async function getNotices(): Promise<Notice[]> {
  await delay(100);
  return NOTICES;
}
