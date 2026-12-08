import type { Metadata } from 'next';
import { getNotices } from '@/lib/api';
import styles from './notice.module.css';

export const metadata: Metadata = {
  title: '공지사항 | 알뜰배달',
};

// [SSG] 이 페이지는 요청 정보(쿠키, 검색어 등)를 쓰지 않고 dynamic 설정도 없어서
// npm run build 할 때 HTML이 한 번 만들어지고, 이후에는 그 HTML을 그대로 보여줍니다.
// 공지사항처럼 거의 바뀌지 않는 내용에 알맞습니다.
// 주기적으로 갱신하고 싶다면 아래 줄의 주석을 풀어 ISR(60초마다 재생성)로 바꿀 수 있습니다.
// export const revalidate = 60;

export default async function NoticePage() {
  const notices = await getNotices();

  return (
    <section>
      <h1 className={styles.title}>공지사항</h1>
      <ul className={styles.list}>
        {notices.map((notice) => (
          <li key={notice.id} className={styles.item}>
            <h2 className={styles.itemTitle}>{notice.title}</h2>
            <time className={styles.date} dateTime={notice.date}>
              {notice.date}
            </time>
            <p className={styles.content}>{notice.content}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
