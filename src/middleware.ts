import { NextRequest, NextResponse } from "next/server";

// Pi 域名所有权验证：Pi 会把 "/validation-key.txt" 直接拼在应用网址末尾。
// 平台分享链接要求 sharecode 精确匹配才放行，若路径拼在 sharecode 值里会被拦截（403）。
// 解决：应用网址末尾放一个空参数（如 &v=token=），Pi 拼接后路径落入该参数的值中，
// sharecode 保持干净可通过网关。本中间件检查所有查询参数，只要任一值含
// validation-key.txt 就返回验证串。
const VALIDATION_KEY =
  "3d2f1157850af84a18aecef7b2d04aeb456aa0b6785cac44cf5161bf3ef656842d57a3880c007e9897a2fec4b4f630bbbe53ef819f427dff2fc474090fcb2e8a";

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
  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
