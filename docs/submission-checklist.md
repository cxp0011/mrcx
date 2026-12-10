# Pi Next Hackathon · 提交材料清单

> 来源：官方活动页 https://minepi.com/pi-next/
> **截止时间：2027-01-05 23:59 PST（= 2027-01-06 07:59 UTC）**
> 提交入口：Developer Web Console → Hackathon
> 官方明确：每个 App 只需**一名队员**提交，但**所有队员都要在 Console 注册**。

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
| 9 | 验证 App 域名 | PiNet 子域名必须是**已验证域名**的子域 | ☐ |
| 10 | 部署到公网 HTTPS | Pi Browser / PiNet 必须能访问；本地 localhost 无法演示 | ☐ |
| 11 | 配置 Pi Authentication | scope 至少含 `username`；本项目只接 Auth，不接支付 | ☐ |
| 12 | 注册 PiNet 子域名 | Application Checklist 里填；格式 `YourName12345.pinet.com`（系统自动加 4–5 位数字） | ☐ |
| 13 | Sandbox → Mainnet | 开发用 `sandbox:true`，提交前切 `false`；代码里 `PiLogin.tsx` 已写好 | ☐ |

> 技术侧已就绪：Pi SDK 引入、后端 `/me` 验签、`pi:<uid>` 身份、PiNet 匿名浏览流程（见 `src/components/PiLogin.tsx`、`src/lib/identity.ts`、`src/app/api/auth/route.ts`）。你只需在 Console 填对配置并部署。

## 三、提交时必交的材料

| # | 材料 | 官方要求 | 状态 |
|---|---|---|---|
| 14 | Demo 视频 | ≤ 3 分钟，公开发布（YouTube 等），链接填进提交表单 | ☐ |
| 15 | 英文名称 | 准确、简洁 | ☐ |
| 16 | Logo | 符合 [Pi 商标指南](https://minepi.com/pi-trademark-guidelines/)；不能照搬 Pi 标识 | ☐ |
| 17 | 英文描述 | 准确说明 App 做什么 | ☐ |
| 18 | 预览图 | 展示 App 界面，建议 3–5 张：书目页 / 投票页 / 作者页 / Pi 登录 | ☐ |
| 19 | PiNet 集成 | **硬性要求**，必须完成第 10、12 项 | ☐ |
| 20 | 隐私政策 | 需要一个可访问的 URL，写明数据如何存储（SQLite 存 Elo 与投票记录） | ☐ |
| 21 | 团队成员列表 | 在提交表单里列出 | ☐ |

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
