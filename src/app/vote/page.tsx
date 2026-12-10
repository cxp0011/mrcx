import { prisma } from "@/lib/prisma";
import VoteArena from "./VoteArena";

export const dynamic = "force-dynamic";

export default async function VotePage({
  searchParams,
}: {
  searchParams: { book?: string };
}) {
  const books = await prisma.book.findMany({
    orderBy: { createdAt: "asc" },
    select: { id: true, title: true, authorName: true },
  });

  const selectedId =
    books.find((b) => b.id === searchParams.book)?.id ?? books[0]?.id ?? "";

  const reviews = selectedId
    ? await prisma.review.findMany({
        where: { bookId: selectedId },
        orderBy: { createdAt: "asc" },
        select: {
          id: true,
          authorName: true,
          content: true,
        },
      })
    : [];

  return (
    <div>
      <div className="page-head">
        <h1>投票擂台</h1>
        <p>两篇书评，选出你认为更好的那篇。不是打分，是比较。</p>
      </div>

      <VoteArena books={books} initialBookId={selectedId} reviews={reviews} />
    </div>
  );
}
