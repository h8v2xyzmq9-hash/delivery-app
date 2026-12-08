'use client';

import { useEffect, useState } from 'react';

// 서버는 localStorage를 읽을 수 없어서, 서버가 만든 HTML(장바구니 0개)과
// 브라우저가 localStorage를 읽은 뒤의 화면(장바구니 3개)이 달라질 수 있습니다.
// 이 차이 때문에 생기는 "Hydration mismatch" 오류를 막기 위해,
// 브라우저에서 첫 렌더링이 끝난 뒤에만 저장된 값을 보여주도록 이 훅을 씁니다.
export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated;
}
