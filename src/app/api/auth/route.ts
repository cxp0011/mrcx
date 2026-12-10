import { NextResponse } from "next/server";
import { verifyPiToken } from "@/lib/identity";
import { VOTER_COOKIE } from "@/lib/constants";

export const dynamic = "force-dynamic";

/** 前端 Pi.authenticate 拿到 accessToken 后调用，后端验签并写入 pi:<uid> 身份 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const accessToken = String(body.accessToken ?? "");
    if (!accessToken) {
      return NextResponse.json({ error: "缺少 accessToken" }, { status: 400 });
    }

    const user = await verifyPiToken(accessToken);
    if (!user) {
      return NextResponse.json({ error: "Pi 身份验签失败" }, { status: 401 });
    }

    const response = NextResponse.json({
      ok: true,
      uid: user.uid,
      username: user.username ?? null,
    });
    response.cookies.set(VOTER_COOKIE, `pi:${user.uid}`, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });
    return response;
  } catch (err) {
    console.error("auth error", err);
    return NextResponse.json({ error: "登录失败" }, { status: 500 });
  }
}

/** 退出登录：清掉身份 cookie，回到匿名模式 */
export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(VOTER_COOKIE, "", { path: "/", maxAge: 0 });
  return response;
}
