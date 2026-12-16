export type CategoryId =
  | "umum"
  | "downloader"
  | "media"
  | "sticker"
  | "ai"
  | "tools"
  | "game"
  | "werewolf"
  | "fun"
  | "rpg"
  | "admin";

export interface CommandCategory {
  id: CategoryId;
  label: string;
}

export interface BotCommand {
  /** Nama command tanpa argumen, mis. ".play" */
  name: string;
  /** Cara pakai lengkap, mis. ".play <judul/link>" */
  usage: string;
  aliases: string[];
  /** Semua | Grup | Admin | RPG | ... */
  access: string;
  desc: string;
  category: CategoryId;
}
