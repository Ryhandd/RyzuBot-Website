// Menyalin daftar command dari repo bot (docs/COMMANDS.md) ke
// src/data/commands.generated.ts supaya website selalu sama dengan bot.
//
// Pakai:  npm run commands:sync
// Lokasi repo bot bisa diganti:  RYZUBOT_DIR=D:\path\ke\RyzuBot npm run commands:sync
//
// Hasilnya ikut di-commit, jadi Vercel tidak perlu akses ke repo bot.

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const botDir = process.env.RYZUBOT_DIR ?? path.resolve(here, "../../../Projek/RyzuBot");
const src = path.join(botDir, "docs", "COMMANDS.md");
const out = path.resolve(here, "../src/data/commands.generated.ts");

const md = readFileSync(src, "utf8");
const pkg = JSON.parse(readFileSync(path.join(botDir, "package.json"), "utf8"));

// Kategori yang ditampilkan di website. Owner sengaja tidak ditampilkan.
const CATEGORY = [
  { match: "Umum", id: "umum", label: "Umum", access: "Semua" },
  { match: "Downloader", id: "downloader", label: "Downloader", access: "Semua" },
  { match: "Gambar", id: "media", label: "Gambar & Media", access: "Semua" },
  { match: "Sticker", id: "sticker", label: "Sticker", access: "Semua" },
  { match: "AI", id: "ai", label: "AI", access: "Semua" },
  { match: "Tools", id: "tools", label: "Tools", access: "Semua" },
  { match: "Game", id: "game", label: "Game", access: "Semua" },
  { match: "Werewolf", id: "werewolf", label: "Werewolf", access: "Grup" },
  { match: "Fun", id: "fun", label: "Fun", access: "Semua" },
  { match: "RPG", id: "rpg", label: "RPG & Ekonomi", access: "RPG" },
  { match: "Admin", id: "admin", label: "Admin Grup", access: "Admin" },
];

// Tabel Fun di COMMANDS.md tidak punya kolom fungsi.
const FUN_DESC = {
  ".apakah": "Jawaban acak ya atau tidak untuk pertanyaanmu",
  ".kerangajaib": "Tanya kerang ajaib, jawabannya misterius",
  ".siapa": "Pilih member grup secara acak",
  ".iq": "Cek IQ seseorang (cuma bercanda)",
  ".tebakumur": "Tebak umur dari nama",
  ".tebakgender": "Tebak gender dari nama",
};

const splitRow = (line) =>
  line
    .trim()
    .replace(/^\||\|$/g, "")
    .split(/(?<!\\)\|/)
    .map((c) => c.trim().replace(/\\\|/g, "|"));

const ticks = (cell) => [...cell.matchAll(/`([^`]+)`/g)].map((m) => m[1].trim());
const clean = (s) => s.replace(/`/g, "").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();

const categories = [];
const commands = [];
let cat = null;
let header = null;

for (const line of md.split(/\r?\n/)) {
  if (line.startsWith("## ")) {
    const title = line.slice(3);
    cat = CATEGORY.find((c) => title.includes(c.match)) ?? null;
    if (cat && !categories.includes(cat)) categories.push(cat);
    header = null;
    continue;
  }
  if (!cat || !line.startsWith("|")) continue;
  const cells = splitRow(line);
  if (cells[0] === "Command") { header = cells.map((h) => h.toLowerCase()); continue; }
  if (!header || /^-+$/.test(cells[0].replace(/[:\s]/g, ""))) continue;

  const col = (name) => { const i = header.findIndex((h) => h.startsWith(name)); return i >= 0 ? cells[i] ?? "" : ""; };
  const tokens = ticks(cells[0]);
  if (!tokens.length) continue;

  const usage = tokens[0];
  // ".ww join <nama>" -> nama ".ww join" supaya subcommand Werewolf tidak bentrok.
  const words = usage.split(/\s+/);
  const name = words[0] === ".ww" && words[1] ? `${words[0]} ${words[1]}` : words[0];
  const aliases = [...new Set([...tokens.slice(1).map((t) => t.split(/\s+/)[0]), ...ticks(col("alias"))])].filter((a) => a !== name);
  let access = clean(col("akses")) || cat.access;
  if (cat.id === "rpg" && (name === ".register" || name === ".daftar")) access = "Semua";
  let desc = clean(col("fungsi"));
  if (!desc && cat.id === "fun") desc = FUN_DESC[name] ?? `Persentase acak "${name.replace(/^\.seberapa/, "seberapa ")}" (cuma bercanda)`;

  commands.push({ name, usage, aliases, access, desc, category: cat.id });
}

const banner = `// File ini dibuat otomatis oleh scripts/sync-commands.mjs dari docs/COMMANDS.md\n// di repo RyzuBot. Jangan diedit manual: jalankan \`npm run commands:sync\`.\n`;
const body = `import type { BotCommand, CommandCategory } from "./types";

export const BOT_VERSION = ${JSON.stringify(pkg.version)};

export const CATEGORIES: CommandCategory[] = ${JSON.stringify(categories.map(({ id, label }) => ({ id, label })), null, 2)};

export const COMMANDS: BotCommand[] = ${JSON.stringify(commands, null, 2)};
`;
writeFileSync(out, banner + "\n" + body);
console.log(`OK: ${commands.length} command dalam ${categories.length} kategori -> ${path.relative(process.cwd(), out)}`);
