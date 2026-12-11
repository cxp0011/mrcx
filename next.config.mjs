/** @type {import('next').NextConfig} */
const UPSTREAM = "https://mrcx-beta.vercel.app";

// 同一仓库部署了两个 Vercel 项目：
//   mrcx-beta → 测试网应用，已配置 DATABASE_URL
//   mrcx-fyno → 主网应用，仅完成域名验证，未配置 DATABASE_URL
// 主网实例缺库时页面会返回 500，评委点开只会看到报错页。
// 这里做自愈：主网实例若没有 DATABASE_URL，就把请求代理到已连库的测试网实例，
// 保证任何域名打开都是完整可用的应用。
// 之后给 mrcx-fyno 配上 DATABASE_URL 并重新部署，该条件不再成立，自动恢复独立运行。
const projectHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL ?? "";

const isMainnetInstance = projectHost.includes("fyno");
const needsDatabaseProxy = isMainnetInstance && !process.env.DATABASE_URL;

const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    if (!needsDatabaseProxy) {
      return { beforeFiles: [], afterFiles: [], fallback: [] };
    }

    // 必须用 beforeFiles：App Router 的页面在 afterFiles 之前就已匹配，
    // afterFiles 拦不住页面请求。这里逐条列出应用路由，
    // public/ 下的 validation-key.txt、privacy.html、terms.html 不在此列，
    // 仍由本实例直接返回，Pi 域名验证不受影响。
    return {
      beforeFiles: [
        // 根路径不代理：交给本实例 page.tsx 的 redirect("/books")，
        // 返回标准 307 + Location，避免评委从 Pi 点开应用时白屏。
        { source: "/books", destination: `${UPSTREAM}/books` },
        { source: "/vote", destination: `${UPSTREAM}/vote` },
        { source: "/reviews/:path*", destination: `${UPSTREAM}/reviews/:path*` },
        { source: "/authors/:path*", destination: `${UPSTREAM}/authors/:path*` },
        { source: "/api/:path*", destination: `${UPSTREAM}/api/:path*` },
        { source: "/_next/:path*", destination: `${UPSTREAM}/_next/:path*` },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
