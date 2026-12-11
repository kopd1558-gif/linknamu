"use client";

import { useState } from "react";
import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  initialCount: number;
};

export default function LinkCard({ link, initialCount }: Props) {
  const [count, setCount] = useState(initialCount);

  const handleClick = () => {
    setCount((c) => c + 1);
    const body = JSON.stringify({ linkId: link.id });
    // 새 탭으로 이동해도 요청이 끊기지 않도록 sendBeacon을 우선 사용합니다.
    const sent =
      typeof navigator !== "undefined" &&
      navigator.sendBeacon?.("/api/clicks", new Blob([body], { type: "application/json" }));
    if (!sent) {
      fetch("/api/clicks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      }).catch(() => {});
    }
  };

  // mailto: 같은 링크는 새 탭을 열면 빈 탭만 남으므로 웹 주소만 새 탭으로 엽니다.
  const isWeb = /^https?:\/\//.test(link.url);

  return (
    <a
      href={link.url}
      target={isWeb ? "_blank" : undefined}
      rel={isWeb ? "noopener noreferrer" : undefined}
      onClick={handleClick}
      // 글래스모피즘: 반투명 흰 배경 + 배경 흐림 + 얇은 밝은 테두리
      className="flex items-center gap-3 rounded-[22px] border border-white/70 bg-white/45 px-4 py-3.5 shadow-[0_6px_24px_-12px_rgba(140,80,40,0.25)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_10px_28px_-12px_rgba(140,80,40,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300/70 active:translate-y-0 dark:border-white/10 dark:bg-white/[0.05] dark:shadow-[0_6px_24px_-12px_rgba(0,0,0,0.6)] dark:hover:bg-white/[0.09]"
    >
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/70 text-lg dark:bg-white/10"
        aria-hidden
      >
        {link.icon}
      </span>
      <span className="flex-1 text-center text-[15px] font-medium">{link.title}</span>
      <span
        className="w-10 shrink-0 text-right text-[11px] tabular-nums text-stone-400 dark:text-stone-500"
        title="클릭 수"
      >
        {count.toLocaleString()}회
      </span>
    </a>
  );
}
