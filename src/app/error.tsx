'use client';

// 페이지를 그리다 오류가 나면 앱 전체가 멈추는 대신 이 화면을 보여줍니다.
// 오류 화면은 "다시 시도" 버튼처럼 사용자 조작이 필요해서 클라이언트 컴포넌트여야 합니다.
// (컴포넌트 이름을 Error로 지으면 자바스크립트 기본 Error와 이름이 겹치므로 ErrorPage로 지었습니다.)
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="empty">
      <p>잠시 문제가 생겼어요. 다시 시도해 주세요.</p>
      <button type="button" className="button-primary" onClick={reset}>
        다시 시도
      </button>
    </div>
  );
}
