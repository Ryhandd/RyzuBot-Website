import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon bulat: foto bot dipotong lingkaran dengan latar transparan. */
export default async function Icon() {
  const img = await readFile(path.join(process.cwd(), "public", "ryzubot.jpg"));
  const src = `data:image/jpeg;base64,${img.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "transparent" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={64} height={64} alt="" style={{ borderRadius: 999, objectFit: "cover" }} />
      </div>
    ),
    size,
  );
}
