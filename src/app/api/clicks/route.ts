import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { getClickCounts, getClicksCollection } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

const validIds = new Set(links.map((l) => l.id));

// GET /api/clicks → { counts: { [linkId]: number } }
export async function GET() {
  const counts = await getClickCounts();
  // 항상 최신 값을 보여주도록 브라우저·CDN이 저장해 두지 않게 합니다.
  return NextResponse.json({ counts }, { headers: { "Cache-Control": "no-store" } });
}

// POST /api/clicks  body: { linkId: string } → 해당 링크 클릭 수 +1
export async function POST(req: Request) {
  let linkId: unknown;
  try {
    ({ linkId } = await req.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  if (typeof linkId !== "string" || !validIds.has(linkId)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const col = await getClicksCollection();
    if (!col) {
      return NextResponse.json({ error: "MONGODB_URI가 설정되지 않았습니다." }, { status: 503 });
    }
    const result = await col.findOneAndUpdate(
      { _id: linkId },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return NextResponse.json({ linkId, count: result?.count ?? 1 });
  } catch (err) {
    console.error("[clicks] 클릭 수 저장 실패:", err);
    return NextResponse.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
