/** 书评擂台的核心规则常量 */
export const INITIAL_RATING = 1200;
export const BASE_K = 32;
export const NEW_VOTER_WEIGHT = 0.2;
export const VETERAN_WEIGHT = 1.0;
/** 前 30 次比较用 0.2 权重，第 31 次起升到 1.0 */
export const VETERAN_THRESHOLD = 30;
/** 同一账号对同一本书最多投 5 次 */
export const MAX_VOTES_PER_BOOK = 5;
/** 匿名投票 cookie 名；Pi 登录后会写入 pi:<uid> */
export const VOTER_COOKIE = "bra_voter_id";
