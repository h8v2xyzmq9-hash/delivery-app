# 알뜰배달 🍱

> 가게를 고르기 전에 **예상 결제금액**을 먼저 보여주는 음식 주문 웹 서비스

배달앱에서는 메뉴 가격, 배달팁, 쿠폰, 최소주문금액이 화면마다 흩어져 있어서
장바구니에 담아 봐야 최종 금액을 알 수 있습니다.
이 프로젝트는 그 불편함을 줄이기 위해 **가게 목록에서부터 예상 결제금액**을 보여주고,
**예산 안의 가게만** 골라 볼 수 있게 만들었습니다.

- 배포: [https://○○.vercel.app](https://○○.vercel.app) ← 배포 후 수정
- 기간: 2026.12 ~ (개인 프로젝트, 기획·개발·배포 100%)

## 기술 스택

| 기술 | 선택 이유 |
| --- | --- |
| Next.js 15 (App Router) | 페이지마다 렌더링 방식(SSR·SSG·CSR)을 다르게 고를 수 있음 |
| TypeScript | 가게·메뉴·장바구니 데이터 구조를 타입으로 정해 실수를 미리 잡음 |
| Zustand | 장바구니와 예산을 여러 페이지에서 공유하고, `persist`로 새로고침해도 유지 |
| CSS Modules | 컴포넌트마다 클래스 이름이 겹치지 않게 스타일을 분리 |

## 실행 방법

```bash
npm install
npm run dev      # 개발 모드: http://localhost:3000
npm run build    # 배포용 빌드 (SSG 페이지가 이때 만들어짐)
npm run start    # 빌드한 결과 실행
```

## 페이지별 렌더링 전략

| 주소 | 페이지 | 렌더링 | 이유 |
| --- | --- | --- | --- |
| `/` | 홈 (가게 목록) | SSR | 영업 여부·배달팁이 자주 바뀌고 검색 노출이 필요함 |
| `/stores/[id]` | 가게 상세 | SSR | 품절·영업 상태가 실시간으로 바뀜 |
| `/notice` | 공지사항 | SSG | 거의 바뀌지 않아 빌드 때 한 번만 만듦 |
| `/cart` | 장바구니 | CSR | 검색 노출이 필요 없고, 데이터가 브라우저(localStorage)에 있음 |
| `/order/complete` | 주문 완료 | SSR | 주소의 검색어(searchParams)로 금액을 받아 표시 |
| `/api/stores` | API | Route Handler | 가게 목록을 JSON으로 제공 |

`npm run build`를 실행하면 터미널에 페이지마다 `○ (Static)` 또는 `ƒ (Dynamic)`가 표시됩니다. 위 표와 같은지 직접 확인해 보세요.

## 주요 기능

1. **예상 결제금액 배지**: 가게 카드에 `대표 메뉴 + 배달팁 − 자동 적용 할인` 금액 표시
2. **예산 설정과 필터**: 1회 주문 예산을 정하면 예산 안의 가게만 보기, 초과 가게는 빨간색 표시
3. **실시간 금액 바**: 가게 상세에서 메뉴를 담는 즉시 최종 금액, 최소주문까지 남은 금액, 쿠폰 조건 안내
4. **장바구니**: 한 가게 메뉴만 담기(다른 가게면 확인 후 교체), 수량 변경, 새로고침해도 유지
5. **카테고리 필터·정렬**: 기본순, 배달 빠른순, 예상금액 낮은순

## 폴더 구조

```
src/
├─ app/                    # 주소 = 폴더 (App Router)
│  ├─ layout.tsx           # 모든 페이지 공통 뼈대 (Header 포함)
│  ├─ page.tsx             # 홈 (SSR)
│  ├─ loading.tsx          # 데이터를 기다리는 동안 보이는 화면
│  ├─ error.tsx            # 오류 화면
│  ├─ not-found.tsx        # 404 화면
│  ├─ stores/[id]/page.tsx # 가게 상세 (SSR, 동적 경로)
│  ├─ cart/page.tsx        # 장바구니 (CSR)
│  ├─ notice/page.tsx      # 공지사항 (SSG)
│  ├─ order/complete/      # 주문 완료
│  └─ api/stores/route.ts  # Route Handler
├─ components/             # 화면 조각 (Header, StoreList, StoreCard, PriceBar 등)
├─ store/                  # Zustand 전역 상태 (장바구니, 예산)
├─ hooks/                  # 커스텀 훅 (useHydrated)
├─ lib/                    # 데이터 가져오기(api.ts), 금액 계산(price.ts)
├─ data/                   # 예시 데이터 (백엔드 대신)
└─ types/                  # 타입 정의
```

## 공부 순서 (추천)

파일을 아래 순서로 읽으면 흐름이 자연스럽게 이어집니다.

1. `src/types/index.ts` — 데이터의 모양부터 이해하기
2. `src/data/stores.ts` → `src/lib/api.ts` — 데이터가 어디서 오는지
3. `src/lib/price.ts` — 핵심 계산 로직 (순수 함수)
4. `src/app/layout.tsx` → `src/app/page.tsx` — 서버 컴포넌트가 데이터를 받는 방법
5. `src/components/StoreList.tsx` → `StoreCard.tsx` — 서버 데이터 + 클라이언트 필터
6. `src/store/cartStore.ts` — Zustand와 persist
7. `src/app/stores/[id]/page.tsx` → `AddToCartButton.tsx` → `PriceBar.tsx` — 서버 페이지 안의 클라이언트 컴포넌트
8. `src/hooks/useHydrated.ts` — 아래 트러블슈팅과 함께 읽기
9. `src/app/cart/page.tsx` — CSR 페이지
10. `src/app/notice/page.tsx` — SSG와 ISR

## 트러블슈팅

### 새로고침하면 장바구니 개수에서 Hydration 오류가 남

| 항목 | 내용 |
| --- | --- |
| 문제 | 장바구니에 메뉴를 담고 새로고침하면 콘솔에 `Hydration failed` 오류가 뜸 |
| 원인 | 서버는 localStorage를 읽을 수 없어 장바구니 0개로 HTML을 만들고, 브라우저는 저장된 3개로 그리려 해서 두 화면이 달라짐 |
| 해결 | `useHydrated` 훅으로 브라우저 첫 렌더링이 끝난 뒤에만 저장된 값을 보여주도록 처리 |
| 결과 | 오류 없이 새로고침 후에도 장바구니 개수 정상 표시 |

> 직접 겪은 문제로 바꿔 쓰는 것이 가장 좋습니다. 개발하다 막힌 문제는 이 표 형식으로 계속 추가하세요.

## 직접 해 볼 과제 (포트폴리오로 쓰기 전에 꼭!)

이 코드를 그대로 쓰기보다, 아래 과제를 직접 해 보며 **내 코드**로 만드세요. 면접에서 설명할 수 있는 부분이 늘어납니다.

- [ ] 서비스 이름, 색상, 가게 데이터를 내 스타일로 바꾸기
- [ ] 메뉴 옵션(사이즈, 맛 선택) 기능 추가하기
- [ ] 가게 검색창 추가하기 (가게명·메뉴명 검색)
- [ ] 홈의 카테고리 필터를 주소(`/?category=치킨`)로 관리해 새로고침해도 유지되게 하기
- [ ] 장바구니에 저장된 가게 정보(배달팁 등)가 서버 정보와 달라졌을 때 처리하기
- [ ] `lib/price.ts`에 테스트 코드(Vitest) 작성하기
- [ ] Lighthouse로 성능·접근성 점수를 측정하고 개선 전후 기록하기
- [ ] Vercel에 배포하고 이 README의 배포 링크 수정하기

## 면접 예상 질문

- 페이지마다 렌더링 방식을 어떻게, 왜 다르게 정했나요?
- 서버 컴포넌트와 클라이언트 컴포넌트를 나눈 기준은 무엇인가요?
- 전역 상태 관리로 Zustand를 고른 이유는? Context API와 차이는?
- Hydration 오류가 왜 생기고, 어떻게 해결했나요?
- 예상 결제금액 계산 로직을 별도 파일로 분리한 이유는?
