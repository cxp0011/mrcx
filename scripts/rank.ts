/**
 * 命令行排名工具
 *   pnpm rank          -> 打印当前 Elo 排行榜
 *   pnpm rank:replay   -> 重放每场比较，打印排名变化过程
 */
import { PrismaClient } from "@prisma/client";
import { computeElo, voterWeight } from "../src/lib/elo";
import { INITIAL_RATING } from "../src/lib/constants";

const prisma = new PrismaClient();
const voterCounts = new Map<string, number>();

function printBoard(board: { name: string; score: number; matches: number }[], title?: string) {
  if (title) console.log(`\n${title}`);
  const sorted = [...board].sort((a, b) => b.score - a.score || b.matches - a.matches);
  console.log("  #   作者           Elo    场次");
  sorted.forEach((row, i) => {
    const name = row.name.padEnd(12, "　").slice(0, 12);
    console.log(
      `  ${String(i + 1).padStart(2)}   ${name}   ${String(row.score).padStart(5)}   ${String(row.matches).padStart(4)}`
    );
  });
}

async function currentRanking() {
  const ratings = await prisma.rating.findMany({
    orderBy: [{ score: "desc" }, { matchesCount: "desc" }],
  });
  console.log("=== 当前作者声誉榜 ===");
  if (ratings.length === 0) {
    console.log("（暂无比较记录，所有作者初始 Elo = " + INITIAL_RATING + "）");
    return;
  }
  printBoard(
    ratings.map((r) => ({ name: r.authorName, score: r.score, matches: r.matchesCount }))
  );
}

async function replay() {
  const matches = await prisma.match.findMany({
    orderBy: { createdAt: "asc" },
    include: { winnerReview: true, loserReview: true },
  });

  console.log("=== 排名变化重放 ===");
  if (matches.length === 0) {
    console.log("（还没有比赛记录，先去 /vote 投几票）");
    return;
  }

  const scores = new Map<string, number>();
  const counts = new Map<string, number>();
  const getScore = (n: string) => scores.get(n) ?? INITIAL_RATING;
  const getCount = (n: string) => counts.get(n) ?? 0;

  let previousOrder = "";
  matches.forEach((m, i) => {
    const w = m.winnerReview.authorName;
    const l = m.loserReview.authorName;

    // 该投票者在此之前的比较次数决定权重
    const voterBefore = voterCounts.get(m.voterId) ?? 0;
    const weight = voterWeight(voterBefore);
    voterCounts.set(m.voterId, voterBefore + 1);

    const elo = computeElo(getScore(w), getScore(l), weight);
    scores.set(w, elo.winnerScore);
    scores.set(l, elo.loserScore);
    counts.set(w, getCount(w) + 1);
    counts.set(l, getCount(l) + 1);

    const board = [...scores.entries()]
      .map(([name, score]) => ({ name, score, matches: getCount(name) }))
      .sort((a, b) => b.score - a.score || b.matches - a.matches);
    const order = board.map((b) => b.name).join("|");
    const changed = order !== previousOrder;
    previousOrder = order;

    console.log(
      `\n[第 ${i + 1} 场] ${w} 胜 ${l}（权重 ${weight}）` +
        (changed ? "  ★ 排名发生变化" : "")
    );
    if (changed) printBoard(board);
  });
}

async function main() {
  const replayMode = process.argv.includes("--replay");
  if (replayMode) await replay();
  else await currentRanking();
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
