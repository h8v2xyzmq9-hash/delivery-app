'use client';

// 가게 상세 페이지는 서버 컴포넌트지만, "담기" 버튼은 클릭 이벤트가 필요해서

// 이 버튼만 클라이언트 컴포넌트로 분리했습니다. (필요한 부분만 클라이언트로!)

import { useCartStore } from '@/store/cartStore';
import type { CartStoreInfo, Menu } from '@/types';
import styles from './AddToCartButton.module.css';

interface Props {
  store: CartStoreInfo;
  menu: Menu;
  disabled?: boolean;
}

export default function AddToCartButton({ store, menu, disabled = false }: Props) {
  const addItem = useCartStore((state) => state.addItem);
  const replaceCart = useCartStore((state) => state.replaceCart);

  const handleClick = () => {
    const result = addItem(store, menu);

    if (result === 'different-store') {
      const ok = window.confirm(
        '장바구니에는 같은 가게의 메뉴만 담을 수 있어요.\n담겨 있던 메뉴를 비우고 이 메뉴를 담을까요?',
      );
      if (ok) replaceCart(store, menu);
    }
  };

  return (
    <button
      type="button"
      className={styles.button}
      onClick={handleClick}
      disabled={disabled}
      aria-label={menu.isSoldOut ? `${menu.name} 품절` : `${menu.name} 장바구니에 담기`}
    >
      {menu.isSoldOut ? '품절' : '담기'}
    </button>
  );
}
