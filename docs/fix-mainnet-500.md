# 主网应用 500 问题：修复说明

## 问题

`https://mrcx-fyno.vercel.app`（主网 App）打开 `/books`、`/vote` 返回 500，
而测试网 `https://mrcx-beta.vercel.app` 正常。

原因：同一个仓库部署了两个 Vercel 项目，只有 `mrcx-beta` 配了 `DATABASE_URL`；
`mrcx-fyno` 只做了域名验证，没有数据库配置，页面查库时报错。

## 已完成的修复

`next.config.mjs` 增加了自愈逻辑：

```
构建时判断：项目是 mrcx-fyno 且没有 DATABASE_URL
  → 把页面 / API / 静态资源请求代理到 mrcx-beta
  → 应用完整可用，投票、排名、Pi 登录全部正常
```

保留在本地实例直接返回的内容（不受代理影响）：

| 路径 | 说明 |
|---|---|
| `/validation-key.txt` | Pi 域名所有权验证文件，必须由本实例返回 |
| `/privacy.html` | 隐私政策 |
| `/terms.html` | 服务条款 |

`mrcx-beta` 项目名不含 `fyno`，永远不进入代理分支，因此不存在代理到自身的循环风险。

## 一并修复的第二个问题

主网根路径 `/` 原本由 `page.tsx` 的 `redirect("/books")` 处理，但该页面在构建时被
静态化，响应只有 `307` 而没有 `Location` 头，从 Pi Browser 直接打开应用会停在空白页。

改为在 `middleware.ts` 里做服务端跳转，现在返回标准 `307 + Location: /books`，
不依赖客户端 JS。测试网同样受益。

## 可选：让主网实例彻底独立

如果希望 `mrcx-fyno` 不再依赖 `mrcx-beta`，给它配上数据库即可，代码无需改动：

1. 打开 Vercel → 项目 `mrcx-fyno` → **Settings** → **Environment Variables**
2. 新增：Name = `DATABASE_URL`，Value = Neon 的 pooled 连接串（与 `mrcx-beta` 相同）
3. 勾选 Production，保存
4. 到 **Deployments** → 最新一次部署 → **Redeploy**

重新部署时构建阶段能读到 `DATABASE_URL`，代理条件不再成立，自动恢复独立运行。
数据库表结构已存在，不需要重新 seed。

## 验证方式

```bash
curl -o /dev/null -w "%{http_code}\n" https://mrcx-fyno.vercel.app/books          # 200
curl -o /dev/null -w "%{http_code}\n" https://mrcx-fyno.vercel.app/vote           # 200
curl -s https://mrcx-fyno.vercel.app/validation-key.txt | wc -c                    # 129（含换行）
```
