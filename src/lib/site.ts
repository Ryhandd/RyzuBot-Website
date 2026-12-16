import { BOT_VERSION, CATEGORIES, COMMANDS } from "@/data/commands.generated";

const WA_NUMBER = "628998821419";

export const SITE = {
  name: "RyzuBot",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ryzubot.vercel.app").replace(/\/$/, ""),
  title: "RyzuBot · Bot WhatsApp Serba Bisa",
  description:
    "RyzuBot adalah bot WhatsApp gratis dengan 130+ command: download TikTok/YouTube/IG, bikin sticker, tanya AI, main game, RPG, dan alat admin grup.",
  owner: "Ryzu",
  version: BOT_VERSION,
  commandCount: COMMANDS.length,
  categoryCount: CATEGORIES.length,
  waNumberDisplay: "+62 899-8821-419",
  /** Buka chat bot dengan pesan ".menu" sudah terisi. */
  waLink: `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(".menu")}`,
  botRepo: "https://github.com/Ryhandd/RyzuBot",
  prefixes: [".", "!", "#", "/", "\\"],
} as const;

/** Tautan chat dengan pesan tertentu, mis. waText(".tt "). */
export const waText = (text: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
