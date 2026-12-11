import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

/**
 * 메인 페이지
 *  ┌──────────────┐
 *  │     (사진)    │  원형 프로필 사진
 *  │     이름      │
 *  │   한 줄 소개   │
 *  │ [ GitHub   ] │  링크 카드 목록 (세로)
 *  │ [ LinkedIn ] │
 *  │ [ 이메일    ] │
 *  └──────────────┘
 */
// 페이지는 바로 그려지고, 클릭 수는 LinkList가 열린 뒤에 따로 불러옵니다.
export default function Home() {
  return (
    <>
      {/* 배경 장식: 카드의 유리 효과가 살아나도록 은은한 빛 번짐을 깔아 둡니다. */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-amber-200/40 blur-3xl dark:bg-amber-700/10" />
        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-orange-300/30 blur-3xl dark:bg-orange-800/10" />
      </div>

      <main className="relative mx-auto flex min-h-screen w-full max-w-[440px] flex-col px-7 pb-10 pt-20 sm:pt-24">
        <div className="absolute right-6 top-6">
          <ThemeToggle />
        </div>

        <Profile profile={profile} />

        <LinkList links={links} />

        <footer className="mt-auto pt-16 text-center text-xs tracking-wide text-stone-400 dark:text-stone-500">
          🌳 링크나무
        </footer>
      </main>
    </>
  );
}
