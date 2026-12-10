import {
  BASE_K,
  INITIAL_RATING,
  NEW_VOTER_WEIGHT,
  VETERAN_THRESHOLD,
  VETERAN_WEIGHT,
} from "./constants";

/** 标准 Elo 期望胜率：E(A) = 1 / (1 + 10^((Rb - Ra)/400)) */
export function expectedScore(ra: number, rb: number): number {
  return 1 / (1 + Math.pow(10, (rb - ra) / 400));
}

/**
 * 投票权重：累计有效比较 < 30 次为 0.2，达到 30 次后为 1.0。
 * 传入的是该投票者「投票前」已完成的比较次数。
 */
export function voterWeight(completedBefore: number): number {
  return completedBefore >= VETERAN_THRESHOLD ? VETERAN_WEIGHT : NEW_VOTER_WEIGHT;
}

/**
 * 计算一次比较后双方的 Elo 变化。
 * 胜者得分 1、负者得分 0，K = BASE_K * 投票权重。
 */
export function computeElo(
  winnerScore: number,
  loserScore: number,
  weight: number
): { winnerScore: number; loserScore: number; winnerDelta: number; loserDelta: number } {
  const k = BASE_K * weight;
  const ew = expectedScore(winnerScore, loserScore);
  const el = expectedScore(loserScore, winnerScore);
  const winnerDelta = k * (1 - ew);
  const loserDelta = k * (0 - el);
  return {
    winnerScore: Math.round(winnerScore + winnerDelta),
    loserScore: Math.round(loserScore + loserDelta),
    winnerDelta: Math.round(winnerDelta),
    loserDelta: Math.round(loserDelta),
  };
}

export function initialRating(): number {
  return INITIAL_RATING;
}
