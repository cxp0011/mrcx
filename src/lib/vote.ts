import { prisma } from "./prisma";
import { computeElo, voterWeight } from "./elo";
import { INITIAL_RATING, MAX_VOTES_PER_BOOK } from "./constants";

export class VoteError extends Error {
  constructor(
    message: string,
    public status: number
  ) {
    super(message);
  }
}

export interface VoteResult {
  matchId: string;
  winnerName: string;
  loserName: string;
  winnerScore: number;
  loserScore: number;
  winnerDelta: number;
  loserDelta: number;
  weight: number;
  votesUsedOnBook: number;
  totalVotes: number;
}

/**
 * 执行一次比较投票。所有校验与写入放在事务内，避免并发超投或分数错乱。
 */
export async function castVote(input: {
  bookId: string;
  winnerReviewId: string;
  loserReviewId: string;
  voterId: string;
}): Promise<VoteResult> {
  const { bookId, winnerReviewId, loserReviewId, voterId } = input;

  if (winnerReviewId === loserReviewId) {
    throw new VoteError("不能拿同一篇书评和自己比较", 400);
  }

  return await prisma.$transaction(async (tx) => {
    const book = await tx.book.findUnique({ where: { id: bookId } });
    if (!book) throw new VoteError("书籍不存在", 404);

    const [winner, loser] = await Promise.all([
      tx.review.findUnique({ where: { id: winnerReviewId } }),
      tx.review.findUnique({ where: { id: loserReviewId } }),
    ]);
    if (!winner || !loser) throw new VoteError("书评不存在", 404);
    if (winner.bookId !== bookId || loser.bookId !== bookId) {
      throw new VoteError("书评不属于这本书", 400);
    }
    if (winner.authorName === loser.authorName) {
      throw new VoteError("同一作者的两篇书评不能互相比较", 400);
    }

    const votesUsedOnBook = await tx.match.count({
      where: { bookId, voterId },
    });
    if (votesUsedOnBook >= MAX_VOTES_PER_BOOK) {
      throw new VoteError(`对《${book.title}》的投票已达上限（${MAX_VOTES_PER_BOOK} 次）`, 429);
    }

    const completedBefore = await tx.match.count({ where: { voterId } });
    const weight = voterWeight(completedBefore);

    // 确保两位作者的 rating 行存在
    const [winnerRating, loserRating] = await Promise.all([
      tx.rating.upsert({
        where: { authorName: winner.authorName },
        create: { authorName: winner.authorName, score: INITIAL_RATING },
        update: {},
      }),
      tx.rating.upsert({
        where: { authorName: loser.authorName },
        create: { authorName: loser.authorName, score: INITIAL_RATING },
        update: {},
      }),
    ]);

    const elo = computeElo(winnerRating.score, loserRating.score, weight);

    const match = await tx.match.create({
      data: { bookId, winnerReviewId, loserReviewId, voterId },
    });

    await Promise.all([
      tx.rating.update({
        where: { id: winnerRating.id },
        data: { score: elo.winnerScore, matchesCount: { increment: 1 } },
      }),
      tx.rating.update({
        where: { id: loserRating.id },
        data: { score: elo.loserScore, matchesCount: { increment: 1 } },
      }),
    ]);

    return {
      matchId: match.id,
      winnerName: winner.authorName,
      loserName: loser.authorName,
      winnerScore: elo.winnerScore,
      loserScore: elo.loserScore,
      winnerDelta: elo.winnerDelta,
      loserDelta: elo.loserDelta,
      weight,
      votesUsedOnBook: votesUsedOnBook + 1,
      totalVotes: completedBefore + 1,
    };
  }, { timeout: 10000 });
}

/** 当前投票者剩余可投次数 */
export async function remainingVotes(bookId: string, voterId: string) {
  const used = await prisma.match.count({ where: { bookId, voterId } });
  return { used, left: Math.max(0, MAX_VOTES_PER_BOOK - used) };
}
