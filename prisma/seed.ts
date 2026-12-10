import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type SeedReview = { author: string; content: string };

type SeedBook = {
  title: string;
  bookAuthor: string;
  reviews: SeedReview[];
};

const books: SeedBook[] = [
  {
    title: "三体",
    bookAuthor: "刘慈欣",
    reviews: [
      { author: "林深", content: "把宇宙社会学写成了一部冷峻的史诗。黑暗森林法则不是科幻点子，而是一面照见人类自尊的镜子。" },
      { author: "周砚", content: "前半部是扎实的硬科幻，后半部突然滑向寓言。我更怀念那个用物理学推演文明的部分。" },
      { author: "陈默", content: "人物偏功能化，但设定本身的冲击力足以弥补。叶文洁的一次回复，改写了两个文明的命运。" },
      { author: "苏叶", content: "读到最后才明白，书名叫「三体」不是讲外星人，是讲人心里的三颗太阳。" },
    ],
  },
  {
    title: "活着",
    bookAuthor: "余华",
    reviews: [
      { author: "顾言", content: "余华用最平静的语气讲述最残忍的事。福贵一次次失去，又一次次继续活着，这本身就是回答。" },
      { author: "许知远", content: "苦难被写得过于密集，几乎成了一种修辞。但那种「活着」的韧性，确实贯穿了整本书。" },
      { author: "沈青", content: "我读到一半放下了三天。不是读不下去，是不舍得读完。余华让我重新理解「平凡」两个字的重量。" },
      { author: "方舟", content: "叙述克制到近乎冷漠，可正是这种冷漠，让最后那句「明天也是好天气」格外响亮。" },
    ],
  },
  {
    title: "百年孤独",
    bookAuthor: "加西亚·马尔克斯",
    reviews: [
      { author: "林深", content: "七代人循环往复的名字和命运，是魔幻现实主义最迷人的地方。你以为在看家族史，其实在看时间的圆圈。" },
      { author: "苏叶", content: "开头那句是神来之笔。多年以后面对行刑队，奥雷里亚诺上校将会回想起那个遥远的下午——一句话装下了整本书。" },
      { author: "周砚", content: "人物太多、名字太像，前十页确实劝退。但撑过去之后，那种宿命感会像雨季一样把你困住。" },
      { author: "陈默", content: "布恩迪亚家族的孤独不是性格，是遗传。每个人都用自己的方式重复，却没人真正逃离。" },
    ],
  },
  {
    title: "人类简史",
    bookAuthor: "尤瓦尔·赫拉利",
    reviews: [
      { author: "顾言", content: "把七万年压缩成三百页，需要勇气。赫拉利最狠的一句是：农业革命是陷阱，小麦驯化了人类。" },
      { author: "许知远", content: "视角很锋利，但有些论断过于简洁。知识减肥后的历史，读起来爽，也容易让人误以为真的懂了。" },
      { author: "沈青", content: "「想象的秩序」这个概念改变了我看世界的方式。货币、国家、公司，都建立在共同虚构之上。" },
      { author: "方舟", content: "读完有一种清醒的眩晕：我们以为自己在追求幸福，其实只是在追逐别人讲给我们的故事。" },
    ],
  },
];

async function main() {
  await prisma.match.deleteMany();
  await prisma.review.deleteMany();
  await prisma.book.deleteMany();
  await prisma.rating.deleteMany();

  let tick = 0;
  const base = Date.UTC(2026, 0, 1, 8, 0, 0);

  for (const seed of books) {
    const book = await prisma.book.create({
      data: {
        title: seed.title,
        authorName: seed.bookAuthor,
        createdAt: new Date(base + tick++ * 60_000),
      },
    });

    for (const review of seed.reviews) {
      await prisma.review.create({
        data: {
          bookId: book.id,
          authorName: review.author,
          content: review.content,
          createdAt: new Date(base + tick++ * 60_000),
        },
      });
    }
  }

  console.log(`Seed 完成：${books.length} 本书，${books.reduce((n, b) => n + b.reviews.length, 0)} 篇书评。`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
