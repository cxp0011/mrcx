# 书评擂台 · Demo 视频口播稿（照着念版）

> 用法：录屏时开这个窗口放在旁边，**【画面】是操作提示（不用念），【念】下面的英文才是要读出来的**。
> 语速约 130–140 词/分钟，全文约 380 词，正常读约 2:50。总时长控制在 3 分钟内。

---

### 镜 1 · 0:00–0:15
**【画面】** `/books` 书目页，鼠标缓慢划过四本书卡片。
**【念】**
> Same book, dozens of reviews — which one is actually worth reading? Ratings tell you a number. Comparisons tell you the truth. This is BookReview Arena.

---

### 镜 2 · 0:15–0:35
**【画面】** 继续展示书目页，点进《三体》。
**【念】**
> Review sections are noisy, and star ratings get inflated. Readers struggle to find the best review; great reviewers get no reputation for their work. We built this for both — readers who want signal, and writers who deserve credit.

---

### 镜 3 · 0:35–1:05
**【画面】** 进入投票页，两篇书评并排 → 点「这篇更好」→ 结果框显示双方新分数与 `+3 / −3`，停留 2 秒。
**【念】**
> Inside a book's arena, two reviews face off. You don't score them — you just pick the better one. That single choice runs an Elo calculation: everyone starts at 1200, the winner gains points, the loser loses them. New voters carry 0.2 weight; after 30 comparisons, full weight. And no account can vote more than five times on one book.

---

### 镜 4 · 1:05–1:35
**【画面】** 投票后跳到作者声誉页，展示 Elo 与总榜；然后切入现成的命令行片段 `submission-assets/cli-replay.mp4`（12 秒，已录好，直接拖进剪映拼接即可，不用自己配环境敲命令）。片段会逐场显示排名变化与 ★ 标记。
**【念】**
> Rankings move the moment a vote lands. The author page shows the live leaderboard, and from the command line we can replay every comparison to show exactly how the standings changed, vote by vote.

---

### 镜 5 · 1:35–1:55
**【画面】** 打开一篇书评详情 → 点进作者声誉页，展示 TA 的书评列表。
**【念】**
> Every review links to its author's reputation page — their Elo, their comparison count, and all their reviews in one place. Reputation is traceable back to the actual writing.

---

### 镜 6 · 1:55–2:20 ★ 关键
**【画面】** 在 **Pi Browser** 里点右上角「Pi 登录」→ 走完 Pi 授权 → 回到页面显示已登录与权重。
**【念】**
> Identity is native to Pi. Sign in with Pi, and the server verifies the access token against Pi's platform API — no custom login, no passwords. The Pi UID becomes the voter ID, so every vote is tied to a real Pi Pioneer, and the fairness rules actually hold.

---

### 镜 7 · 2:20–2:40 ★ 关键
**【画面】** 在**普通浏览器**打开应用 → 匿名浏览书目和书评 → 点投票时提示去 Pi Browser。
> 提示：还没有 PiNet 子域名也没关系，这一镜直接用普通浏览器打开 `https://mrcx-beta.vercel.app` 演示匿名浏览即可，效果一样。
**【念】**
> Through PiNet, anyone can browse the arenas in any browser — no wallet, no sign-in required. Only when they want to vote do we guide them into Pi Browser to authenticate. Web2 discovery, Web3 identity.

---

### 镜 8 · 2:40–2:55
**【画面】** 回到作者榜全景缓慢缩放；结尾卡显示 App 名 + 一句话。
**【念】**
> BookReview Arena turns subjective opinions into a transparent, evolving reputation system — useful for readers, fair to writers, and native to Pi's identity-verified community. Compare, don't score.

---

## 录制小贴士

- **强调词**（读到时稍微加重/放慢）：`comparison`、`Elo`、`Pi`、`PiNet`、`1200`、`0.2`、`five`。
- **超时了怎么办**：优先删掉镜 5 的第二句（`Reputation is traceable...`），**不要动镜 6、7**——Pi 相关是评分重点。
- **投票结果一定停留 2 秒**，让评委看清 `+3 / −3` 的分数变化，这是技术完整性的直接证据。
- **先录画面、后配旁白**，比一边操作一边念更稳；配旁白时用本稿对着读即可。
