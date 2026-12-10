import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function ReviewPage({ params }: { params: { id: string } }) {
  const review = await prisma.review.findUnique({
    where: { id: params.id },
    include: { book: true },
  });
  if (!review) notFound();

  const rating = await prisma.rating.findUnique({
    where: { authorName: review.authorName },
  });

  return (
    <div>
      <div className="page-head">
        <p>
          <Link href="/books">书目</Link> / 《{review.book.title}》
        </p>
        <h1>{review.authorName} 的书评</h1>
        <p>
          <span className="tag">Elo {rating?.score ?? 1200}</span>{" "}
          <span className="muted">· {rating?.matchesCount ?? 0} 场比较</span>
        </p>
      </div>

      <div className="panel">
        <div className="review-content">{review.content}</div>
      </div>

      <div style={{ marginTop: 18 }}>
        <Link href={`/authors/${encodeURIComponent(review.authorName)}`} className="tag">
          查看作者声誉页 →
        </Link>
      </div>
    </div>
  );
}
