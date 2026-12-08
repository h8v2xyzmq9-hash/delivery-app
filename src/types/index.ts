// 서비스 전체에서 쓰는 타입을 한곳에 모아 둡니다.
// 데이터의 "모양"을 먼저 정해 두면, 잘못된 값을 넣었을 때 코드를 실행하기 전에 에디터가 알려줍니다.

export const CATEGORIES = ['치킨', '피자', '한식', '분식', '중식', '카페·디저트'] as const;

// 위 배열의 값들 중 하나만 들어올 수 있는 타입 ('치킨' | '피자' | ...)
export type Category = (typeof CATEGORIES)[number];

export interface Coupon {
  amount: number; // 할인 금액
  minOrder: number; // 쿠폰을 쓸 수 있는 최소 메뉴 금액
}

export interface Menu {
  id: string;
  name: string;
  price: number;
  description: string;
  isRepresentative?: boolean; // 대표 메뉴 여부 (예상 결제금액 계산 기준)
  isSoldOut?: boolean;
}

export interface Store {
  id: string;
  name: string;
  category: Category;
  emoji: string;
  rating: number;
  reviewCount: number;
  deliveryTime: [number, number]; // [최소, 최대] 분
  deliveryTip: number;
  minOrder: number;
  coupon?: Coupon;
  isOpen: boolean;
  description: string;
  menus: Menu[];
}

// 가게 목록 화면에서는 메뉴 전체가 필요 없으므로 menus를 빼고,
// 목록에 보여줄 계산 결과(대표 메뉴, 예상 결제금액)를 더합니다.
export type StoreSummary = Omit<Store, 'menus'> & {
  representativeMenu: string | null;
  expectedPrice: number | null;
};

// 장바구니가 금액 계산에 필요한 가게 정보만 골라낸 타입
export type CartStoreInfo = Pick<Store, 'id' | 'name' | 'deliveryTip' | 'minOrder' | 'coupon'>;

export interface CartItem {
  menuId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface PriceSummary {
  menuTotal: number; // 담은 메뉴 합계
  deliveryTip: number;
  discount: number;
  total: number; // 예상 결제금액
  minOrderRemaining: number; // 최소주문금액까지 남은 금액
  couponRemaining: number; // 쿠폰 조건까지 남은 금액
}

export interface Notice {
  id: string;
  title: string;
  date: string;
  content: string;
}
