import { NextResponse } from "next/server";

/**
 * Proxy ke endpoint /health milik bot.
 * - Alamat server bot (BOT_HEALTH_URL) hanya dibaca di server, tidak bocor ke pengunjung.
 * - Hanya field aman yang diteruskan (tanpa RAM, error, dsb).
 * - Hasil di-cache 30 detik supaya bot tidak dibanjiri request.
 */
export const revalidate = 30;

export type BotStatus =
  | { configured: false }
  | { configured: true; online: boolean; uptime: number | null; checkedAt: string };

export async function GET() {
  const base = process.env.BOT_HEALTH_URL?.trim().replace(/\/$/, "");
  if (!base) return NextResponse.json<BotStatus>({ configured: false });

  const checkedAt = new Date().toISOString();
  try {
    const res = await fetch(`${base}/health`, {
      signal: AbortSignal.timeout(5000),
      next: { revalidate: 30 },
    });
    const data = (await res.json()) as { bot?: string; uptime?: number };
    return NextResponse.json<BotStatus>({
      configured: true,
      online: data.bot === "connected",
      uptime: typeof data.uptime === "number" ? data.uptime : null,
      checkedAt,
    });
  } catch {
    return NextResponse.json<BotStatus>({ configured: true, online: false, uptime: null, checkedAt });
  }
}
