import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Gambar pratinjau saat link website dibagikan (WhatsApp, X, Discord, dll). */
export default async function OpengraphImage() {
  const img = await readFile(path.join(process.cwd(), "public", "ryzubot.jpg"));
  const avatar = `data:image/jpeg;base64,${img.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "0 80px",
          gap: 64,
          color: "#f5f7ff",
          background:
            "radial-gradient(circle at 15% 10%, rgba(46,230,166,.55), transparent 45%), radial-gradient(circle at 60% -10%, rgba(91,140,255,.6), transparent 45%), radial-gradient(circle at 95% 30%, rgba(180,108,255,.55), transparent 40%), #06070d",
        }}
      >
        <div
          style={{
            display: "flex",
            padding: 8,
            borderRadius: 999,
            background: "linear-gradient(135deg,#2ee6a6,#5b8cff,#b46cff)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={avatar} width={340} height={340} alt="" style={{ borderRadius: 999, objectFit: "cover" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 30, color: "#2ee6a6", fontWeight: 600 }}>{`Bot WhatsApp · v${SITE.version}`}</div>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -4, lineHeight: 1, marginTop: 12 }}>{SITE.name}</div>
          <div style={{ fontSize: 38, color: "#a6acc4", marginTop: 24, lineHeight: 1.3 }}>
            {`${SITE.commandCount}+ command: downloader, sticker, AI, game, RPG, admin grup.`}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 36,
              fontSize: 28,
              padding: "14px 28px",
              borderRadius: 999,
              background: "#f5f7ff",
              color: "#06070d",
              fontWeight: 600,
              alignSelf: "flex-start",
            }}
          >
            Ketik .menu untuk mulai
          </div>
        </div>
      </div>
    ),
    size,
  );
}
