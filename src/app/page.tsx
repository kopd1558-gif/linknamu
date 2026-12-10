import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";
import { getClickCounts } from "@/lib/mongodb";

// 클릭 수를 매 요청마다 최신으로 보여주기 위해 동적 렌더링합니다.
export const dynamic = "force-dynamic";

/**
 * 메인 페이지 (wireframe.png 기준)
 *  ┌──────────────┐
 *  │     (사진)    │  원형 프로필 사진
 *  │     이름      │
 *  │   한 줄 소개   │
 *  │ [ GitHub   ] │  링크 카드 목록 (세로)
 *  │ [ LinkedIn ] │
 *  │ [ Blog     ] │
 *  └──────────────┘
 */
export default async function Home() {
  const counts = await getClickCounts();

  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-md flex-col px-6 pb-10 pt-16 sm:pt-20">
      {/* 다크모드 토글: 와이어프레임 레이아웃을 밀어내지 않도록 우측 상단에 띄워 둡니다. */}
      <div className="absolute right-5 top-5">
        <ThemeToggle />
      </div>

      {/* 상단: 원형 프로필 사진 · 이름 · 한 줄 소개 */}
      <Profile profile={profile} />

      {/* 하단: 링크 카드 목록 */}
      <ul className="mt-10 flex flex-col gap-4">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} initialCount={counts[link.id] ?? 0} />
          </li>
        ))}
      </ul>

      <footer className="mt-auto pt-12 text-center text-xs text-neutral-400 dark:text-neutral-600">
        🌳 링크나무
      </footer>
    </main>
  );
}
