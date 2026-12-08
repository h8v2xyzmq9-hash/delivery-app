import Link from 'next/link';

// notFound()를 호출하거나 없는 주소로 들어오면 보여지는 화면입니다.
export default function NotFound() {
  return (
    <div className="empty">
      <p>찾으시는 페이지가 없어요.</p>
      <Link href="/" className="button-primary">
        홈으로 가기
      </Link>
    </div>
  );
}
