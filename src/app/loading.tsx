// 같은 폴더의 page.tsx가 데이터를 기다리는 동안 자동으로 보여지는 화면입니다.
export default function Loading() {
  return (
    <p className="loading" role="status">
      가게 정보를 불러오는 중이에요…
    </p>
  );
}
