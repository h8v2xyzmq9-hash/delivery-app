import type { CartItem, CartStoreInfo, Menu, PriceSummary, Store } from '@/types';

// 금액 계산은 화면과 분리된 "순수 함수"로 둡니다.
// 같은 입력이면 항상 같은 결과가 나오므로 테스트하기 쉽고, 서버와 브라우저 어디서든 쓸 수 있습니다.

export function formatWon(amount: number): string {
  return `${amount.toLocaleString('ko-KR')}원`;
}

// 대표 메뉴가 품절이면 품절이 아닌 첫 메뉴를 대신 씁니다.
export function getRepresentativeMenu(store: Store): Menu | null {
  return (
    store.menus.find((menu) => menu.isRepresentative && !menu.isSoldOut) ??
    store.menus.find((menu) => !menu.isSoldOut) ??
    null
  );
}

// 예상 결제금액 = 대표 메뉴 가격 + 배달팁 - 자동 적용 가능한 할인
// 영업 중이 아니거나 주문 가능한 메뉴가 없으면 null을 돌려줘 화면에서 배지를 숨깁니다.
export function calcExpectedPrice(store: Store): number | null {
  const menu = getRepresentativeMenu(store);
  if (!store.isOpen || !menu) return null;

  const discount = store.coupon && menu.price >= store.coupon.minOrder ? store.coupon.amount : 0;
  return menu.price + store.deliveryTip - discount;
}

export function calcPriceSummary(items: CartItem[], store: CartStoreInfo): PriceSummary {
  const menuTotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const isEmpty = items.length === 0;

  const coupon = store.coupon;
  const couponApplied = coupon !== undefined && menuTotal >= coupon.minOrder;
  const discount = couponApplied && coupon ? coupon.amount : 0;
  const couponRemaining = coupon && !couponApplied && !isEmpty ? coupon.minOrder - menuTotal : 0;

  const deliveryTip = isEmpty ? 0 : store.deliveryTip;

  return {
    menuTotal,
    deliveryTip,
    discount,
    total: menuTotal + deliveryTip - discount,
    minOrderRemaining: Math.max(0, store.minOrder - menuTotal),
    couponRemaining,
  };
}
