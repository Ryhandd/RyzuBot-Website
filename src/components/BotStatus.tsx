"use client";

import { useEffect, useState } from "react";
import type { BotStatus as Status } from "@/app/api/status/route";
import { SITE } from "@/lib/site";

function formatUptime(sec: number) {
  const d = Math.floor(sec / 86400);
  const h = Math.floor((sec % 86400) / 3600);
  const m = Math.floor((sec % 3600) / 60);
  if (d) return `${d} hari ${h} jam`;
  if (h) return `${h} jam ${m} menit`;
  return `${m} menit`;
}

/**
 * Pil status di hero. Kalau BOT_HEALTH_URL belum diisi di Vercel,
 * yang tampil hanya versi bot (tanpa klaim online palsu).
 */
export function BotStatus() {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    let alive = true;
    const load = () =>
      fetch("/api/status")
        .then((r) => r.json() as Promise<Status>)
        .then((s) => alive && setStatus(s))
        .catch(() => alive && setStatus({ configured: false }));
    load();
    const id = setInterval(() => document.visibilityState === "visible" && load(), 60_000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  if (!status || !status.configured) {
    return (
      <span className="eyebrow">
        <span className="size-2 rounded-full bg-mint shadow-[0_0_12px_var(--color-mint)]" />
        RyzuBot v{SITE.version} · {SITE.commandCount} command
      </span>
    );
  }

  const { online, uptime } = status;
  return (
    <span className="eyebrow" role="status" aria-live="polite">
      <span className="relative grid size-2 place-items-center">
        {online && <span className="absolute size-2 animate-pulse-ring rounded-full bg-mint" />}
        <span className={`size-2 rounded-full ${online ? "bg-mint shadow-[0_0_12px_var(--color-mint)]" : "bg-amber-400"}`} />
      </span>
      {online ? (
        <>
          Bot online{uptime ? <span className="text-fg-3"> · aktif {formatUptime(uptime)}</span> : null}
        </>
      ) : (
        "Bot sedang maintenance, coba lagi sebentar"
      )}
    </span>
  );
}
