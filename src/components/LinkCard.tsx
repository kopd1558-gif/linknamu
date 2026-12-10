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

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="group flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 dark:border-neutral-800 dark:bg-neutral-900"
    >
      {link.icon && (
        <span className="text-xl" aria-hidden>
          {link.icon}
        </span>
      )}
      <span className="flex-1 text-center font-medium">{link.title}</span>
      <span
        className="min-w-[3rem] text-right text-xs tabular-nums text-neutral-500 dark:text-neutral-400"
        title="클릭 수"
      >
        {count.toLocaleString()}회
      </span>
    </a>
  );
}
