import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import PiLogin from "@/components/PiLogin";

export const metadata: Metadata = {
  title: "书评擂台 BookReview Arena",
  description: "书评两两比较，用 Elo 计算作者声誉",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <script src="https://sdk.minepi.com/pi-sdk.js" async />
      </head>
      <body>
        <header className="site-header">
          <div className="wrap header-inner">
            <a href="/books" className="brand">
              书评擂台
            </a>
            <nav className="nav">
              <a href="/books">书目</a>
              <a href="/vote">投票</a>
            </nav>
            <PiLogin />
          </div>
        </header>
        <main className="wrap main">{children}</main>
        <footer className="site-footer">
          <div className="wrap">书评擂台 · Elo 作者声誉 · Pi Next Hackathon MVP</div>
        </footer>
      </body>
    </html>
  );
}
