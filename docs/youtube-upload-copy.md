# YouTube 上传文案 · BookReview Arena

> 用途：Pi Next Hackathon 提交用 Demo 视频
> 视频文件：`submission-assets/demo-video.mp4`（2:08，1280×720）
> 说明：下面每一栏都可以直接复制粘贴。**不要改动引号内的英文**，剪贴板粘贴即可。

---

## 1. 标题（Title）

**首选（复制这一行）：**

```
BookReview Arena — Rank Reviews by Comparison, Not by Score | Pi Next Hackathon
```

字数：79 / 100（YouTube 上限 100 字符）

备选（如果想更短一点、移动端不被截断）：

```
BookReview Arena — Elo-Ranked Book Reviews on Pi | Pi Next Hackathon
```

> 为什么这样写：前半句是品牌 + 一句话定位（评委 3 秒能看懂做什么），后半句带 "Pi Next Hackathon"，方便官方按关键词检索参赛作品。

---

## 2. 简介（Description）

**整段复制，包含章节时间轴和链接：**

```
BookReview Arena turns subjective book reviews into a transparent, evolving reputation system.

Same book, dozens of reviews — which one is actually worth reading? Star ratings tell you a number. Comparisons tell you the truth. Inside each book's arena, two reviews face off and you simply pick the better one. That single choice runs an Elo calculation: every author starts at 1200, the winner gains points, the loser loses them. New voters carry 0.2 weight until they've completed 30 valid comparisons, and no account can vote more than five times on the same book.

The result is a leaderboard that moves the moment a vote lands, and a reputation score that traces back to actual writing — not to whoever shouted loudest.

Identity is native to Pi. Sign in with Pi, and the server verifies the access token against Pi's platform API — no custom login, no passwords. Your Pi UID becomes your voter ID, so one Pioneer, one vote budget. And through PiNet, anyone can browse every arena in any browser without a wallet or sign-in; only voting guides you into Pi Browser to authenticate.

Built with Next.js 14, TypeScript, Prisma, and Pi SDK.

CHAPTERS
0:00 Intro
0:03 Same book, dozens of reviews
0:15 The problem with star ratings
0:29 Inside the arena — pick the better review
0:53 A leaderboard that moves on every vote
1:05 Replay every ranking change from the CLI
1:11 Every score traces back to real writing
1:22 Pi identity — one Pioneer, one vote budget
1:39 PiNet — browse anywhere, vote with Pi
1:52 Compare, don't score

LINKS
Live app: https://mrcx-beta.vercel.app
Source code: https://github.com/cxp0011/mrcx
Privacy policy: https://mrcx-beta.vercel.app/privacy.html

#PiNetwork #PiNext #BookReview
```

> 章节时间点已按当前视频版本对齐，若你上传后发现某段画面略有偏差，直接改那几行数字即可（YouTube 要求第一个章节必须从 0:00 开始）。

---

## 3. 标签（Tags）

**复制这一行（逗号分隔，共 391 字符，在 500 上限内）：**

```
Pi Network, Pi Network app, Pi Next Hackathon, Pi Next, PiNet, Pi SDK, Pi authentication, Pi Browser, book reviews, book review app, Elo rating, Elo ranking, review ranking, pairwise comparison, reputation system, Next.js, TypeScript, Prisma, web3 app, decentralized identity, reading community, book recommendations, indie authors, hackathon project, MVP demo, ranking algorithm, voting app
```

> 前 3 个标签权重最高。这里把 "Pi Network" / "Pi Next Hackathon" / "PiNet" 放在最前面，是为了让官方在检索参赛作品时能命中。

---

## 4. 其他栏位设置

| 栏位 | 填什么 |
|---|---|
| **可见性** | **公开（Public）** ← 必须，否则评委打不开 |
| **观众** | 否，不是为儿童打造 |
| **播放列表** | 可不建；如要建，命名 `Pi Next Hackathon 2027` |
| **分类** | Science & Technology |
| **视频语言** | English (United States) |
| **字幕语言** | English —— 视频已烧录英文硬字幕，无需再上传 |
| **缩略图** | 用 `submission-assets/logo.png`，或从视频 0:02 截片头卡（1280×720 刚好符合要求） |
| **发布日期** | 立即公开 |
| **评论** | 可关闭（Hackathon 作品，避免无关评论） |

---

## 5. 上传后要做的两件事

1. **复制视频链接**（形如 `https://youtu.be/XXXXXXXXXXX`），填进 Pi Next 提交表单的 Demo Video 字段。
2. **自己用无痕窗口打开一次链接**，确认是「公开可看」而不是「仅自己可见」——这一步很多人栽过，链接看似正常，评委打开却是 404 或需要登录。

---

## 6. 备用方案

如果 YouTube 上传遇到问题（比如账号验证、地区限制），可以直接用已托管好的直链填表单：

```
https://mrcx-beta.vercel.app/demo-video.mp4
```

该链接已实测：HTTP 200、`video/mp4`、3.5 MB、浏览器原生播放器可正常播放 2:08 全片。缺点是不算"视频平台发布"，若评委严格按字面审可能被质疑，所以**优先 YouTube**。
