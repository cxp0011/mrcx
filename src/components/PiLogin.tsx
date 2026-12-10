"use client";

import { useEffect, useState } from "react";

declare global {
  interface Window {
    Pi?: {
      init: (config: { version: string; sandbox?: boolean }) => void;
      authenticate: (
        scopes: string[],
        onIncomplete?: (payment: unknown) => void
      ) => Promise<{
        accessToken: string;
        user: { uid: string; username?: string };
      }>;
    };
  }
}

type Me = { isPi: boolean; totalVotes: number; weight: number };

export default function PiLogin() {
  const [me, setMe] = useState<Me | null>(null);
  const [loading, setLoading] = useState(false);
  const [inPiBrowser, setInPiBrowser] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setInPiBrowser(/PiBrowser/i.test(navigator.userAgent) || !!window.Pi);
    fetch("/api/me")
      .then((r) => r.json())
      .then(setMe)
      .catch(() => setMe(null));
  }, []);

  async function login() {
    setLoading(true);
    try {
      if (!window.Pi) {
        alert("请在 Pi Browser 中打开本页面以使用 Pi 登录");
        return;
      }
      window.Pi.init({ version: "2.0", sandbox: false });
      const auth = await window.Pi.authenticate(["username"], () => {});
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessToken: auth.accessToken }),
      });
      if (!res.ok) throw new Error("验签失败");
      setMe({ isPi: true, totalVotes: me?.totalVotes ?? 0, weight: me?.weight ?? 0.2 });
      window.location.reload();
    } catch {
      alert("Pi 登录失败或已取消");
    } finally {
      setLoading(false);
    }
  }

  async function logout() {
    await fetch("/api/auth", { method: "DELETE" });
    window.location.reload();
  }

  if (me?.isPi) {
    return (
      <div className="pi-box">
        <span className="pi-chip">Pi 已登录 · {me.totalVotes} 票 · 权重 {me.weight}</span>
        <button className="pi-btn ghost" onClick={logout}>
          退出
        </button>
      </div>
    );
  }

  return (
    <div className="pi-box">
      <button className="pi-btn" onClick={login} disabled={loading}>
        {loading ? "登录中…" : inPiBrowser ? "Pi 登录" : "Pi 登录（需 Pi Browser）"}
      </button>
    </div>
  );
}
