import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AuthorPage({
  params,
}: {
  params: { name: string };
}) {
  const name = decodeURIComponent(params.name);
  const ratings = await prisma.rating.findMany({
    orderBy: [{ score: "desc" }, { matchesCount: "desc" }],
  });
  const index = ratings.findIndex((r) => r.authorName === name);
  const rating = index >= 0 ? ratings[index] : null;

  const reviews = await prisma.review.findMany({
    where: { authorName: name },
    include: { book: true },
    orderBy: { createdAt: "asc" },
  });

  if (!rating && reviews.length === 0) notFound();

  const score = rating?.score ?? 1200;
  const matchesCount = rating?.matchesCount ?? 0;
  const rank = index >= 0 ? index + 1 : null;

  return (
    <div>
      <div className="page-head">
        <p>
          <Link href="/books">书目</Link> / 作者声誉
        </p>
        <h1>{name}</h1>
        <p>
          <span className="tag">Elo {score}</span>{" "}
          <span className="muted">
            · {matchesCount} 场比较
            {rank ? ` · 总排名 #${rank}` : " · 尚未参与比较"}
          </span>
        </p>
      </div>

      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 16 }}>TA 的书评</h2>
        <div className="card-grid">
          {reviews.map((review) => (
            <Link key={review.id} href={`/reviews/${review.id}`} className="card">
              <h3>《{review.book.title}》</h3>
              <div className="meta" style={{ marginTop: 6 }}>
                {review.content.slice(0, 48)}
                {review.content.length > 48 ? "…" : ""}
              </div>
              <div className="foot">阅读全文 →</div>
            </Link>
          ))}
        </div>
      </div>

      <div>
        <h2 style={{ fontSize: 16, marginBottom: 12 }}>作者声誉榜</h2>
        <table className="board">
          <thead>
            <tr>
              <th className="rank">#</th>
              <th>作者</th>
              <th>Elo 分数</th>
              <th>比较场次</th>
            </tr>
          </thead>
          <tbody>
            {ratings.map((r, i) => (
              <tr key={r.authorName} style={r.authorName === name ? { background: "var(--accent-soft)" } : undefined}>
                <td className="rank">{i + 1}</td>
                <td>
                  <Link href={`/authors/${encodeURIComponent(r.authorName)}`}>{r.authorName}</Link>
                </td>
                <td className="score">{r.score}</td>
                <td>{r.matchesCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
