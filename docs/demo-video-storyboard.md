# 书评擂台 · 3 分钟 Demo 视频分镜脚本

> 面向 Pi Next 评委（英文评审）。建议**画面英文界面 + 英文旁白/字幕**，时长控制在 **2:50–3:00**，留 10 秒缓冲。
> 官方要求视频必须覆盖 5 件事：产品是什么、功能与界面 walkthrough、面向谁、解决什么问题、**Pi 如何融入体验**。下面每一镜都标注了对应要求。

## 录制前准备

1. 跑 `pnpm db:reset` 把数据库清成干净状态（初始 Elo 全 1200）。
2. 浏览器分辨率设 1280×720 或 1920×1080，缩放 100%，隐藏书签栏。
3. 准备两个环境：**Pi Browser**（演示 Pi 登录）和**普通浏览器**（演示 PiNet 匿名浏览）。
4. 先录画面、后配旁白；每镜投票结果出来后**停留 2 秒**让评委看清分数变化。
5. CLI 那一镜把终端字号调大，方便看清排名数字。

---

## 分镜表

### 镜 1 · 开场钩子（0:00–0:15）

- **画面**：`/books` 书目页，鼠标缓慢划过四本书的卡片。
- **旁白**："Same book, dozens of reviews — which one is actually worth reading? Ratings tell you a number. Comparisons tell you the truth. This is BookReview Arena."
- **字幕**：`BookReview Arena — rank reviews by comparison, not by score`
- **覆盖**：产品是什么 / 独特性

### 镜 2 · 问题与目标用户（0:15–0:35）

- **画面**：继续展示书目页，点进《三体》。
- **旁白**："Review sections are noisy, and star ratings get inflated. Readers struggle to find the best review; great reviewers get no reputation for their work. We built this for both — readers who want signal, and writers who deserve credit."
- **字幕**：`For readers seeking signal, and reviewers deserving credit`
- **覆盖**：面向谁 / 解决什么问题

### 镜 3 · 核心机制（0:35–1:05）

- **画面**：进入 `/vote?book=三体`，两篇书评并排 → 点「这篇更好」→ 结果框显示双方新分数与 `+3 / −3`。
- **旁白**："Inside a book's arena, two reviews face off. You don't score them — you just pick the better one. That single choice runs an Elo calculation: everyone starts at 1200, the winner gains points, the loser loses them. New voters carry 0.2 weight; after 30 comparisons, full weight. And no account can vote more than five times on one book."
- **字幕**：`Pairwise vote → Elo · start 1200 · weight 0.2 → 1.0 · max 5/book`
- **覆盖**：功能与界面 walkthrough / 技术完整性

### 镜 4 · 排名实时变化（1:05–1:35）

- **画面**：投票后跳到 `/authors/林深` 声誉页，展示 Elo 与总榜；切到终端跑 `pnpm rank:replay`。
- **旁白**："Rankings move the moment a vote lands. The author page shows the live leaderboard, and from the command line we can replay every comparison to show exactly how the standings changed, vote by vote."
- **字幕**：`Live leaderboard · replayable ranking history`
- **覆盖**：功能 walkthrough / 技术创新

### 镜 5 · 书评与作者页（1:35–1:55）

- **画面**：打开一篇书评 `/reviews/[id]` → 点进作者声誉页，展示 TA 的书评列表。
- **旁白**："Every review links to its author's reputation page — their Elo, their comparison count, and all their reviews in one place. Reputation is traceable back to the actual writing."
- **字幕**：`Every score traces back to real writing`
- **覆盖**：界面 walkthrough / UI-UX

### 镜 6 · Pi 登录（1:55–2:20）★ 关键

- **画面**：在 **Pi Browser** 里点右上角「Pi 登录」→ 走完 Pi 授权 → 回到页面显示「Pi 已登录 · 权重」。
- **旁白**："Identity is native to Pi. Sign in with Pi, and the server verifies the access token against Pi's platform API — no custom login, no passwords. The Pi UID becomes the voter ID, so every vote is tied to a real Pi Pioneer, and the fairness rules actually hold."
- **字幕**：`Pi Sign-in → verified UID → one person, one vote budget`
- **覆盖**：**Pi 如何融入体验** / 与生态需求契合

### 镜 7 · PiNet 匿名浏览（2:20–2:40）★ 关键

- **画面**：在**普通 Chrome** 里打开应用（PiNet URL）→ 匿名浏览书目和书评 → 点投票时提示去 Pi Browser。
- **旁白**："Through PiNet, anyone can browse the arenas in any browser — no wallet, no sign-in required. Only when they want to vote do we guide them into Pi Browser to authenticate. Web2 discovery, Web3 identity."
- **字幕**：`PiNet: browse anywhere, vote with Pi`
- **覆盖**：**Pi 如何融入体验** / PiNet 硬性要求 / 长期实用性

### 镜 8 · 收尾（2:40–2:55）

- **画面**：回到作者榜全景，缓慢缩放；结尾卡显示 App 名 +一句话。
- **旁白**："BookReview Arena turns subjective opinions into a transparent, evolving reputation system — useful for readers, fair to writers, and native to Pi's identity-verified community. Compare, don't score."
- **字幕**：`Compare, don't score. | BookReview Arena`
- **覆盖**：总结 / 长期实用性 / 独特性

---

## 评审维度覆盖对照

| 官方评审维度 | 对应镜头 |
|---|---|
| 符合 Mainnet 上架规范 | 镜 6、7（Pi 登录 + PiNet 集成） |
| Pi 实用性与生态契合 | 镜 6、7（真实 UID 防刷票 + 开放浏览） |
| 技术完整性与创新 | 镜 3、4（Elo 引擎 + 可重放排名） |
| UI/UX 与导航 | 镜 1、3、5（书目 → 投票 → 作者页链路） |
| 长期链上实用性 | 镜 4、8（可累积、可追溯的声誉） |
| 独特性与差异化 | 镜 1、2（两两比较替代打分） |

## 旁白录制提示

- 语速约 **130–140 词/分钟**；全文约 380 词，对应约 2:50。
- 强调词：`comparison`、`Elo`、`Pi`、`PiNet`、`1200`、`0.2`、`five`。
- 若超时，优先删镜 5 的第二句，不要动镜 6、7（Pi 相关是评分重点）。
