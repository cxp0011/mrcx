import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function BooksPage() {
  const books = await prisma.book.findMany({
    orderBy: { createdAt: "asc" },
    include: {
      _count: { select: { reviews: true, matches: true } },
      reviews: {
        select: { authorName: true },
        distinct: ["authorName"],
      },
    },
  });

  return (
    <div>
      <div className="page-head">
        <h1>书目</h1>
        <p>每本书是一个独立擂台。选中一本书，让它的书评两两对决。</p>
      </div>

      <div className="card-grid">
        {books.map((book) => (
          <Link key={book.id} href={`/vote?book=${book.id}`} className="card">
            <h3>《{book.title}》</h3>
            <div className="meta">著者：{book.authorName}</div>
            <div className="meta" style={{ marginTop: 6 }}>
              {book._count.reviews} 篇书评 · {book.reviews.length} 位作者 · {book._count.matches} 场比较
            </div>
            <div className="foot">进入擂台 →</div>
          </Link>
        ))}
      </div>

      {books.length === 0 && (
        <div className="panel muted">还没有书籍，请先运行 <code>pnpm db:reset</code> 播种数据。</div>
      )}
    </div>
  );
}
