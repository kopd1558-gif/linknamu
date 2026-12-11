"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

type Counts = Record<string, number>;

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 데이터를 받기 전에는 모두 0회로 보여줍니다.
  const [counts, setCounts] = useState<Counts>({});

  // 페이지가 열리면 모든 링크의 클릭 수를 한 번에 가져옵니다.
  useEffect(() => {
    let cancelled = false;
    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { counts: Counts }) => {
        if (cancelled) return;
        // 응답이 오기 전에 카드를 눌러 숫자가 이미 올라갔다면 더 큰 값을 유지합니다.
        setCounts((prev) => {
          const merged: Counts = { ...data.counts };
          for (const [id, n] of Object.entries(prev)) {
            merged[id] = Math.max(merged[id] ?? 0, n);
          }
          return merged;
        });
      })
      .catch(() => {
        // 불러오기에 실패하면 0회 표시를 그대로 둡니다.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const increment = (id: string) =>
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));

  return (
    <ul className="mt-12 flex flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} count={counts[link.id] ?? 0} onClicked={() => increment(link.id)} />
        </li>
      ))}
    </ul>
  );
}
