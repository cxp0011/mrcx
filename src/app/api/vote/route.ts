import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { resolveVoter } from "@/lib/identity";
import { castVote, VoteError } from "@/lib/vote";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const bookId = String(body.bookId ?? "");
    const winnerReviewId = String(body.winnerReviewId ?? "");
    const loserReviewId = String(body.loserReviewId ?? "");

    if (!bookId || !winnerReviewId || !loserReviewId) {
      return NextResponse.json({ error: "缺少必要参数" }, { status: 400 });
    }

    const { voterId } = resolveVoter();
    const result = await castVote({
      bookId,
      winnerReviewId,
      loserReviewId,
      voterId,
    });

    // 让四个页面在投票后拿到最新排名
    revalidatePath("/books");
    revalidatePath("/vote");
    revalidatePath(`/authors/${encodeURIComponent(result.winnerName)}`);
    revalidatePath(`/authors/${encodeURIComponent(result.loserName)}`);

    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    if (err instanceof VoteError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    console.error("vote error", err);
    return NextResponse.json({ error: "投票失败，请稍后再试" }, { status: 500 });
  }
}
