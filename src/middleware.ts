import { NextRequest, NextResponse } from "next/server";

// Pi 域名所有权验证：Pi 会把 "/validation-key.txt" 直接拼在应用网址末尾。
// 平台分享链接要求 sharecode 精确匹配才放行，若路径拼在 sharecode 值里会被拦截（403）。
// 解决：应用网址末尾放一个空参数（如 &v=token=），Pi 拼接后路径落入该参数的值中，
// sharecode 保持干净可通过网关。本中间件检查所有查询参数，只要任一值含
// validation-key.txt 就返回验证串。
const VALIDATION_KEY =
  "312a95688a83605e012bf6e28defdf125c73ed8da233cd539f5673cf5ee4f6f9b168bbcdda5e4957ff221ef69c065f781d23b3d7c09710a4b859eda13cfb979d";

export function middleware(req: NextRequest) {
  for (const value of req.nextUrl.searchParams.values()) {
    if (value.includes("validation-key.txt")) {
      return new NextResponse(VALIDATION_KEY, {
        status: 200,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      });
    }
  }

  // 根路径用标准 307 跳转，而不是交给 page.tsx 的 redirect()：
  // 后者在构建时被静态化，响应只有 307 没有 Location 头，
  // 从 Pi Browser 直接打开应用会出现空白页。
  if (req.nextUrl.pathname === "/") {
    return NextResponse.redirect(new URL("/books", req.url), 307);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
