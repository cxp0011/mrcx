import { cookies } from "next/headers";
import { randomUUID } from "crypto";
import { VOTER_COOKIE } from "./constants";

const PI_ME_ENDPOINT = "https://api.minepi.com/v2/me";

export type PiUser = { uid: string; username?: string };

/** 用 accessToken 调 Pi Platform API /me 验签，换取app维度的 uid */
export async function verifyPiToken(accessToken: string): Promise<PiUser | null> {
  try {
    const res = await fetch(PI_ME_ENDPOINT, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { uid?: string; username?: string };
    if (!data.uid) return null;
    return { uid: data.uid, username: data.username };
  } catch {
    return null;
  }
}

/**
 * 解析当前投票者身份。
 * - 已 Pi 登录：cookie 中是 pi:<uid>
 * - 普通浏览器降级：anon:<uuid>，同样写 cookie 保证稳定
 * isPi 表示是否 Pi 账号，用于前端展示。
 */
export function resolveVoter(): { voterId: string; isPi: boolean; isNew: boolean } {
  const store = cookies();
  const existing = store.get(VOTER_COOKIE)?.value;
  if (existing) {
    return {
      voterId: existing,
      isPi: existing.startsWith("pi:"),
      isNew: false,
    };
  }
  const anonId = `anon:${randomUUID()}`;
  store.set(VOTER_COOKIE, anonId, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
  return { voterId: anonId, isPi: false, isNew: true };
}
