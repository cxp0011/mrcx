# Pi Next Hackathon · 提交材料清单

> 来源：官方活动页 https://minepi.com/pi-next/
> **截止时间：2027-01-05 23:59 PST（= 2027-01-06 07:59 UTC）**
> 提交入口：Developer Web Console → Hackathon
> 官方明确：每个 App 只需**一名队员**提交，但**所有队员都要在 Console 注册**。

---

## 0. 现成交付物（已备好，提交时直接复制）

| 项目 | 内容 / 地址 |
|---|---|
| 应用英文名 | `BookReview Arena` |
| App ID | `6b197e37bb84de217dfea95a`（测试网 / 已验证部署） |
| 应用 URL | `https://mrcx-beta.vercel.app` |
| 域名所有权验证 | ✅ 已通过（validation-key.txt 128 位，线上返回正确） |
| 隐私政策 URL | `https://mrcx-beta.vercel.app/privacy.html` ✅ 已上线 |
| 预览图（4 张） | `submission-assets/01-books.png`、`02-vote.png`、`03-review.png`、`04-author.png` |
| Logo | `submission-assets/logo.png`（1024×1024，书本对决 + Elo 柱状图，**无文字、无 Pi 标识**，符合商标指南） |
| Demo 视频分镜 | `docs/demo-video-storyboard.md`（8 镜头，约 2:50） |
| 英文描述（可直接用） | `BookReview Arena ranks book reviews by letting readers compare two reviews of the same book head-to-head. Each vote updates an Elo rating, so the most trusted reviewers rise to the top. New accounts start with a 0.2 vote weight that grows to 1.0 after 30 valid comparisons, and each account can vote up to five times per book.` |
| PiNet URL（硬性要求） | `https://bookreviewarena3561.pinet.com`（已创建，实测可访问） |

> 说明：主网（Mainnet）生产应用在 Console 中已创建但**未部署**——Hackathon 提交只需测试网应用 + 提交表单里填 PiNet 子域名即可，主网非提交必需。若后续要正式上架，再回来走主网部署（需换一个与测试网不同的 Vercel 域名）。

---

## 一、账号与注册（你现在就可以做，与开发并行）

| # | 材料 / 动作 | 说明 | 状态 |
|---|---|---|---|
| 1 | Pi 账号 | 在 Pi App 内注册并完成 KYC | ☐ |
| 2 | Pi Browser | 安装 Pi Browser，用于真机演示 Pi 登录 | ☐ |
| 3 | Developer Web Console 账号 | https://developers.minepi.com | ☐ |
| 4 | 注册 Pi Next | Console → Hackathon tab，点注册 | ☐ |
| 5 | 全体队员注册 | 每位队员都要注册，否则不计入评奖资格 | ☐ |
| 6 | 确定提交人 | 只让一名队员提交 App | ☐ |

## 二、App 配置（拿到账号后，在 Console 完成）

| # | 材料 / 动作 | 说明 | 状态 |
|---|---|---|---|
| 7 | App 英文名 | 建议 `BookReview Arena`（需唯一，先查重） | ☐ |
| 8 | 创建 App 记录 | 获得 App ID 与 server API key | ☐ |
| 9 | 验证 App 域名 | PiNet 子域名必须是**已验证域名**的子域 | ✅ `mrcx-beta.vercel.app` 已验证通过 |
| 10 | 部署到公网 HTTPS | Pi Browser / PiNet 必须能访问；本地 localhost 无法演示 | ✅ `https://mrcx-beta.vercel.app` |
| 11 | 配置 Pi Authentication | scope 至少含 `username`；本项目只接 Auth，不接支付 | ☐ |
| 12 | 注册 PiNet 子域名 | Application Checklist 里填；格式 `YourName12345.pinet.com`（系统自动加 4–5 位数字） | ☐ |
| 13 | Sandbox → Mainnet | 开发用 `sandbox:true`，提交前切 `false`；代码里 `PiLogin.tsx` 已写好 | ☐ |

> 技术侧已就绪：Pi SDK 引入、后端 `/me` 验签、`pi:<uid>` 身份、PiNet 匿名浏览流程（见 `src/components/PiLogin.tsx`、`src/lib/identity.ts`、`src/app/api/auth/route.ts`）。你只需在 Console 填对配置并部署。

## 三、提交时必交的材料

| # | 材料 | 官方要求 | 状态 |
|---|---|---|---|
| 14 | Demo 视频 | ≤3 分钟，真实界面 walkthrough，公开可访问链接 | ✅ `submission-assets/demo-video.mp4`（**2:08**，真实界面录屏+英文配音+逐句字幕+CLI片段）<br>YouTube 链接：`https://youtu.be/S1poryF4UU8`（提交表单填这个）<br>备用直链：`https://mrcx-beta.vercel.app/demo-video.mp4` |
| 15 | 英文名称 | 准确、简洁 | ✅ `BookReview Arena` |
| 16 | Logo | 符合 [Pi 商标指南](https://minepi.com/pi-trademark-guidelines/)；不能照搬 Pi 标识 | ✅ `submission-assets/logo.png`（已生成，无品牌标识） |
| 17 | 英文描述 | 准确说明 App 做什么 | ✅ 见第 0 节，可直接复制 |
| 18 | 预览图 | 展示 App 界面，建议 3–5 张：书目页 / 投票页 / 作者页 / Pi 登录 | ✅ 4 张已备好（见第 0 节） |
| 19 | PiNet 集成 | **硬性要求**，PiNet 子域名（基于已验证域名） | ✅ 已创建：`bookreviewarena3561`，URL `https://bookreviewarena3561.pinet.com`（实测 HTTP 200，可访问） |
| 20 | 隐私政策 | 需要一个可访问的 URL，写明数据如何存储 | ✅ `https://mrcx-beta.vercel.app/privacy.html` |
| 21 | 团队成员列表 | 在提交表单里列出 | ☐ ← 待你填 |

## 四、可选

| # | 材料 | 说明 | 状态 |
|---|---|---|---|
| 22 | Midpoint submission | 官方会通过邮件通知细节，选中可获得曝光与反馈 | ☐ |
| 23 | SoloHost 版本 | 若走 SoloHost 通道，需在 Pi Desktop 发布并填 SoloHost App ID | ☐ |

---

## 五、当前代码状态对照

**已完成（无需你动手）**
- 四张表：book / review / match / rating
- 四个页面：`/books`、`/reviews/[id]`、`/vote`、`/authors/[name]`
- Elo 引擎：初始 1200、权重 0.2→1.0、每书 5 次上限
- Pi Auth 前端 + 后端验签、PiNet 匿名浏览兼容
- CLI 排名与变化重放：`pnpm rank` / `pnpm rank:replay`
- 生产构建通过，端到端投票链路已验证

**需要你提供 / 完成**
- 第 1–13 项账号与配置
- 第 14–21 项物料（Logo、英文描述、预览图、隐私政策、视频、队员名单）
- 公网部署地址

## 六、时间线建议

| 时间 | 事项 |
|---|---|
| 现在 ~ 12 月中 | 注册账号、Console 配置、部署公网、拿 PiNet URL |
| 12 月中 ~ 12 月底 | 真机测试 Pi 登录 + 录 demo 视频（脚本见 `demo-video-storyboard.md`） |
| 2027-01-05 前 | Console 提交全部材料，确认视频链接公开可访问 |
| 留意邮箱 | Midpoint submission 邀请（可选） |

> 提醒：录视频前先跑 `pnpm db:reset` 清掉测试数据，让评委从干净的 1200 分开始看。
