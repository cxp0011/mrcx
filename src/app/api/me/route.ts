import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { VOTER_COOKIE, VETERAN_THRESHOLD, MAX_VOTES_PER_BOOK } from "@/lib/constants";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

/** 当前投票者身份/权重；带 book 参数时附带该书的剩余票数 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const bookId = searchParams.get("book");
  const voterId = cookies().get(VOTER_COOKIE)?.value ?? null;

  const totalVotes = voterId
    ? await prisma.match.count({ where: { voterId } })
    : 0;
  const base = {
    isPi: !!voterId?.startsWith("pi:"),
    loggedIn: !!voterId?.startsWith("pi:"),
    totalVotes,
    weight: totalVotes >= VETERAN_THRESHOLD ? 1.0 : 0.2,
    threshold: VETERAN_THRESHOLD,
  };

  if (bookId && voterId) {
    const used = await prisma.match.count({ where: { voterId, bookId } });
    return NextResponse.json({ ...base, used, left: Math.max(0, MAX_VOTES_PER_BOOK - used) });
  }
  if (bookId) {
    return NextResponse.json({ ...base, used: 0, left: MAX_VOTES_PER_BOOK });
  }
  return NextResponse.json(base);
}
