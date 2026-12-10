"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type Book = { id: string; title: string; authorName: string };
type Review = { id: string; authorName: string; content: string };

type Result = {
  winnerName: string;
  loserName: string;
  winnerScore: number;
  loserScore: number;
  winnerDelta: number;
  loserDelta: number;
  weight: number;
  votesUsedOnBook: number;
};

function pickPair(reviews: Review[]): [Review, Review] | null {
  if (reviews.length < 2) return null;
  // 排除同一作者的配对，避免自我比较
  const candidates = reviews.filter(
    (r) => reviews.filter((x) => x.authorName === r.authorName).length > 0
  );
  const pool = candidates.length >= 2 ? candidates : reviews;
  for (let attempt = 0; attempt < 40; attempt++) {
    const a = pool[Math.floor(Math.random() * pool.length)];
    const b = pool[Math.floor(Math.random() * pool.length)];
    if (a && b && a.id !== b.id && a.authorName !== b.authorName) return [a, b];
  }
  // 兜底：找任意不同作者的一对
  for (const a of pool) {
    for (const b of pool) {
      if (a.id !== b.id && a.authorName !== b.authorName) return [a, b];
    }
  }
  return null;
}

export default function VoteArena({
  books,
  initialBookId,
  reviews,
}: {
  books: Book[];
  initialBookId: string;
  reviews: Review[];
}) {
  const router = useRouter();
  const [bookId, setBookId] = useState(initialBookId);
  const [pair, setPair] = useState<[Review, Review] | null>(() => pickPair(reviews));
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [left, setLeft] = useState<number | null>(null);

  const currentBook = useMemo(
    () => books.find((b) => b.id === bookId),
    [books, bookId]
  );

  useEffect(() => {
    setPair(pickPair(reviews));
    setResult(null);
    setError("");
    setLeft(null);
  }, [reviews, bookId]);

  useEffect(() => {
    if (!bookId) return;
    fetch(`/api/me?book=${encodeURIComponent(bookId)}`)
      .then((r) => r.json())
      .then((d) => setLeft(d.left ?? null))
      .catch(() => setLeft(null));
  }, [bookId, result]);

  function switchBook(id: string) {
    setBookId(id);
    router.push(`/vote?book=${id}`);
  }

  async function vote(winner: Review, loser: Review) {
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookId,
          winnerReviewId: winner.id,
          loserReviewId: loser.id,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "投票失败");
        return;
      }
      setResult(data as Result);
      setLeft(5 - data.votesUsedOnBook);
      setPair(pickPair(reviews));
      router.refresh();
    } catch {
      setError("网络错误，请重试");
    } finally {
      setBusy(false);
    }
  }

  if (!currentBook) {
    return <div className="panel muted">请先到「书目」页选择一本书。</div>;
  }

  if (reviews.length < 2) {
    return (
      <div className="panel muted">
        《{currentBook.title}》目前不足 2 篇书评，无法比较。
      </div>
    );
  }

  return (
    <div>
      <div className="arena-bar">
        <select value={bookId} onChange={(e) => switchBook(e.target.value)}>
          {books.map((b) => (
            <option key={b.id} value={b.id}>
              《{b.title}》
            </option>
          ))}
        </select>
        <span className="muted">
          本场剩余票数：{left === null ? "…" : `${left} / 5`}
        </span>
        <button className="secondary-btn" onClick={() => { setPair(pickPair(reviews)); setResult(null); }}>
          换一对
        </button>
      </div>

      {pair && (
        <div className="arena">
          <div className="vote-card">
            <div className="who">作者：{pair[0].authorName}</div>
            <div className="text">{pair[0].content}</div>
            <button className="vote-btn" disabled={busy} onClick={() => vote(pair[0], pair[1])}>
              这篇更好 →
            </button>
          </div>
          <div className="versus">VS</div>
          <div className="vote-card">
            <div className="who">作者：{pair[1].authorName}</div>
            <div className="text">{pair[1].content}</div>
            <button className="vote-btn" disabled={busy} onClick={() => vote(pair[1], pair[0])}>
              这篇更好 →
            </button>
          </div>
        </div>
      )}

      {result && (
        <div className="result-box">
          比较完成：
          <b className={result.winnerDelta >= 0 ? "up" : "down"}>
            {result.winnerName} {result.winnerScore}（{result.winnerDelta >= 0 ? "+" : ""}{result.winnerDelta}）
          </b>{" "}
          vs{" "}
          <b className={result.loserDelta >= 0 ? "up" : "down"}>
            {result.loserName} {result.loserScore}（{result.loserDelta >= 0 ? "+" : ""}{result.loserDelta}）
          </b>
          <div className="muted" style={{ marginTop: 6 }}>
            本次权重 {result.weight} · 已投 {result.votesUsedOnBook}/5
          </div>
        </div>
      )}

      {error && <div className="err-box">{error}</div>}
    </div>
  );
}
