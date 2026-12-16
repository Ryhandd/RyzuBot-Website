// File ini dibuat otomatis oleh scripts/sync-commands.mjs dari docs/COMMANDS.md
// di repo RyzuBot. Jangan diedit manual: jalankan `npm run commands:sync`.

import type { BotCommand, CommandCategory } from "./types";

export const BOT_VERSION = "2.5.0";

export const CATEGORIES: CommandCategory[] = [
  {
    "id": "umum",
    "label": "Umum"
  },
  {
    "id": "downloader",
    "label": "Downloader"
  },
  {
    "id": "media",
    "label": "Gambar & Media"
  },
  {
    "id": "sticker",
    "label": "Sticker"
  },
  {
    "id": "ai",
    "label": "AI"
  },
  {
    "id": "tools",
    "label": "Tools"
  },
  {
    "id": "game",
    "label": "Game"
  },
  {
    "id": "werewolf",
    "label": "Werewolf"
  },
  {
    "id": "fun",
    "label": "Fun"
  },
  {
    "id": "rpg",
    "label": "RPG & Ekonomi"
  },
  {
    "id": "admin",
    "label": "Admin Grup"
  }
];

export const COMMANDS: BotCommand[] = [
  {
    "name": ".menu",
    "usage": ".menu",
    "aliases": [],
    "access": "Semua",
    "desc": "Menu utama (pilih sub-menu lewat polling)",
    "category": "umum"
  },
  {
    "name": ".help",
    "usage": ".help",
    "aliases": [
      ".start",
      ".panduan"
    ],
    "access": "Semua",
    "desc": "Panduan cara pakai bot",
    "category": "umum"
  },
  {
    "name": ".ping",
    "usage": ".ping",
    "aliases": [
      ".p",
      ".speed"
    ],
    "access": "Semua",
    "desc": "Cek kecepatan respon",
    "category": "umum"
  },
  {
    "name": ".owner",
    "usage": ".owner",
    "aliases": [
      ".own"
    ],
    "access": "Semua",
    "desc": "Kirim kontak owner",
    "category": "umum"
  },
  {
    "name": ".premium",
    "usage": ".premium",
    "aliases": [
      ".prem",
      ".vip"
    ],
    "access": "Semua",
    "desc": "Info status premium",
    "category": "umum"
  },
  {
    "name": ".afk",
    "usage": ".afk <alasan>",
    "aliases": [
      ".off"
    ],
    "access": "Semua",
    "desc": "Pasang status AFK",
    "category": "umum"
  },
  {
    "name": ".play",
    "usage": ".play <judul/link>",
    "aliases": [],
    "access": "Semua",
    "desc": "Cari & kirim audio YouTube",
    "category": "downloader"
  },
  {
    "name": ".ytmp3",
    "usage": ".ytmp3 <link>",
    "aliases": [],
    "access": "Semua",
    "desc": "YouTube ke MP3",
    "category": "downloader"
  },
  {
    "name": ".ytmp4",
    "usage": ".ytmp4 <link>",
    "aliases": [
      ".video"
    ],
    "access": "Semua",
    "desc": "YouTube ke MP4",
    "category": "downloader"
  },
  {
    "name": ".tiktok",
    "usage": ".tiktok <link>",
    "aliases": [
      ".tt",
      ".ttdl"
    ],
    "access": "Semua",
    "desc": "Video TikTok tanpa watermark + audio asli",
    "category": "downloader"
  },
  {
    "name": ".instagram",
    "usage": ".instagram <link>",
    "aliases": [
      ".ig",
      ".igdl"
    ],
    "access": "Semua",
    "desc": "Foto/video Instagram",
    "category": "downloader"
  },
  {
    "name": ".facebook",
    "usage": ".facebook <link>",
    "aliases": [
      ".fb",
      ".fbdl"
    ],
    "access": "Semua",
    "desc": "Video Facebook",
    "category": "downloader"
  },
  {
    "name": ".spotify",
    "usage": ".spotify <link>",
    "aliases": [
      ".sp",
      ".spdl",
      ".spotifydl"
    ],
    "access": "Semua",
    "desc": "Lagu Spotify",
    "category": "downloader"
  },
  {
    "name": ".mediafire",
    "usage": ".mediafire <link>",
    "aliases": [
      ".mfdl"
    ],
    "access": "Semua",
    "desc": "File MediaFire",
    "category": "downloader"
  },
  {
    "name": ".scribd",
    "usage": ".scribd <link>",
    "aliases": [
      ".scribddl"
    ],
    "access": "Semua",
    "desc": "Dokumen/PDF Scribd",
    "category": "downloader"
  },
  {
    "name": ".pinterest",
    "usage": ".pinterest <query>",
    "aliases": [
      ".pin"
    ],
    "access": "Semua",
    "desc": "Cari gambar Pinterest",
    "category": "media"
  },
  {
    "name": ".nekosia",
    "usage": ".nekosia <tag>",
    "aliases": [
      ".ns"
    ],
    "access": "Semua",
    "desc": "Cari gambar anime via Nekosia",
    "category": "media"
  },
  {
    "name": ".neko",
    "usage": ".neko",
    "aliases": [
      ".foxgirl",
      ".wolfgirl",
      ".maid",
      ".vtuber"
    ],
    "access": "Semua",
    "desc": "Gambar anime random sesuai kategori",
    "category": "media"
  },
  {
    "name": ".waifu",
    "usage": ".waifu",
    "aliases": [
      ".wf"
    ],
    "access": "Semua",
    "desc": "Gambar waifu random",
    "category": "media"
  },
  {
    "name": ".keanu",
    "usage": ".keanu [w] [h] [-y] [-g]",
    "aliases": [
      ".keanureeves",
      ".kr"
    ],
    "access": "Semua",
    "desc": "Gambar Keanu Reeves, bisa atur ukuran",
    "category": "media"
  },
  {
    "name": ".meme",
    "usage": ".meme",
    "aliases": [
      ".memes",
      ".darkjokes"
    ],
    "access": "Semua",
    "desc": "Gambar meme / dark jokes random",
    "category": "media"
  },
  {
    "name": ".sticker",
    "usage": ".sticker",
    "aliases": [
      ".s",
      ".stiker"
    ],
    "access": "Semua",
    "desc": "Gambar/video jadi sticker (kirim atau reply)",
    "category": "sticker"
  },
  {
    "name": ".smeme",
    "usage": ".smeme <atas|bawah>",
    "aliases": [],
    "access": "Semua",
    "desc": "Sticker meme dengan teks (reply gambar)",
    "category": "sticker"
  },
  {
    "name": ".qc",
    "usage": ".qc <teks>",
    "aliases": [],
    "access": "Semua",
    "desc": "Sticker quote card",
    "category": "sticker"
  },
  {
    "name": ".brat",
    "usage": ".brat <teks>",
    "aliases": [],
    "access": "Semua",
    "desc": "Sticker teks gaya \"brat\"",
    "category": "sticker"
  },
  {
    "name": ".vbrat",
    "usage": ".vbrat <teks>",
    "aliases": [],
    "access": "Semua",
    "desc": "Versi animasi .brat",
    "category": "sticker"
  },
  {
    "name": ".wm",
    "usage": ".wm <pack|author>",
    "aliases": [],
    "access": "Semua",
    "desc": "Ganti watermark sticker (reply sticker)",
    "category": "sticker"
  },
  {
    "name": ".toimg",
    "usage": ".toimg",
    "aliases": [],
    "access": "Semua",
    "desc": "Sticker jadi gambar",
    "category": "sticker"
  },
  {
    "name": ".tovideo",
    "usage": ".tovideo",
    "aliases": [
      ".tovid"
    ],
    "access": "Semua",
    "desc": "Sticker animasi jadi video",
    "category": "sticker"
  },
  {
    "name": ".sa",
    "usage": ".sa",
    "aliases": [],
    "access": "Semua",
    "desc": "Audio sticker: pasangkan gambar/video + audio (maks 25 detik)",
    "category": "sticker"
  },
  {
    "name": ".sacancel",
    "usage": ".sacancel",
    "aliases": [],
    "access": "Semua",
    "desc": "Batalkan proses .sa",
    "category": "sticker"
  },
  {
    "name": ".ai",
    "usage": ".ai <pertanyaan>",
    "aliases": [
      ".tanya",
      ".ask",
      ".chatgpt",
      ".gpt"
    ],
    "access": "Semua",
    "desc": "Tanya AI",
    "category": "ai"
  },
  {
    "name": ".aiimg",
    "usage": ".aiimg <prompt>",
    "aliases": [
      ".draw"
    ],
    "access": "Semua",
    "desc": "Buat gambar dengan AI",
    "category": "ai"
  },
  {
    "name": ".remini",
    "usage": ".remini",
    "aliases": [
      ".hd",
      ".upscale"
    ],
    "access": "Semua",
    "desc": "Perjelas foto buram (reply foto)",
    "category": "ai"
  },
  {
    "name": ".say",
    "usage": ".say <teks>",
    "aliases": [
      ".tts",
      ".vn"
    ],
    "access": "Semua",
    "desc": "Teks jadi suara",
    "category": "ai"
  },
  {
    "name": ".shimi",
    "usage": ".shimi on/off",
    "aliases": [],
    "access": "Semua",
    "desc": "Chatbot Shimi (gaya gaul)",
    "category": "ai"
  },
  {
    "name": ".simi",
    "usage": ".simi on/off",
    "aliases": [],
    "access": "Semua",
    "desc": "Chatbot Simi (gaya ceria)",
    "category": "ai"
  },
  {
    "name": ".viewonce",
    "usage": ".viewonce",
    "aliases": [
      ".retrieve",
      ".q"
    ],
    "access": "Semua",
    "desc": "Buka pesan sekali lihat (reply pesannya)",
    "category": "tools"
  },
  {
    "name": ".who",
    "usage": ".who",
    "aliases": [
      ".w"
    ],
    "access": "Semua",
    "desc": "Lacak pengirim asli pesan yang diteruskan",
    "category": "tools"
  },
  {
    "name": ".cuaca",
    "usage": ".cuaca <kota>",
    "aliases": [
      ".weather"
    ],
    "access": "Semua",
    "desc": "Info cuaca",
    "category": "tools"
  },
  {
    "name": ".kurs",
    "usage": ".kurs <dari> <ke>",
    "aliases": [
      ".rate"
    ],
    "access": "Semua",
    "desc": "Konversi mata uang",
    "category": "tools"
  },
  {
    "name": ".quote",
    "usage": ".quote",
    "aliases": [
      ".motivasi"
    ],
    "access": "Semua",
    "desc": "Kutipan motivasi random",
    "category": "tools"
  },
  {
    "name": ".kamus",
    "usage": ".kamus <kata>",
    "aliases": [
      ".define"
    ],
    "access": "Semua",
    "desc": "Arti kata (KBBI)",
    "category": "tools"
  },
  {
    "name": ".translate",
    "usage": ".translate <kode> <teks>",
    "aliases": [
      ".tr",
      ".ts"
    ],
    "access": "Semua",
    "desc": "Terjemahkan teks",
    "category": "tools"
  },
  {
    "name": ".qr",
    "usage": ".qr <teks/link>",
    "aliases": [],
    "access": "Semua",
    "desc": "Buat QR code",
    "category": "tools"
  },
  {
    "name": ".calc",
    "usage": ".calc <rumus>",
    "aliases": [],
    "access": "Semua",
    "desc": "Kalkulator",
    "category": "tools"
  },
  {
    "name": ".shorturl",
    "usage": ".shorturl <url>",
    "aliases": [],
    "access": "Semua",
    "desc": "Persingkat link",
    "category": "tools"
  },
  {
    "name": ".base64",
    "usage": ".base64",
    "aliases": [
      ".encode",
      ".decode"
    ],
    "access": "Semua",
    "desc": "Encode/decode Base64",
    "category": "tools"
  },
  {
    "name": ".biner",
    "usage": ".biner",
    "aliases": [
      ".binary"
    ],
    "access": "Semua",
    "desc": "Teks ke biner dan sebaliknya",
    "category": "tools"
  },
  {
    "name": ".screenshot",
    "usage": ".screenshot <url>",
    "aliases": [
      ".ss"
    ],
    "access": "Semua",
    "desc": "Screenshot website",
    "category": "tools"
  },
  {
    "name": ".genshin",
    "usage": ".genshin",
    "aliases": [
      ".gi"
    ],
    "access": "Semua",
    "desc": "Wiki Genshin Impact (karakter, senjata, artifak, dll)",
    "category": "tools"
  },
  {
    "name": ".id",
    "usage": ".id <game> <id>",
    "aliases": [
      ".id-checker"
    ],
    "access": "Semua",
    "desc": "Cek akun game: ff, mlbb, codm, aov, genshin",
    "category": "tools"
  },
  {
    "name": ".tictactoe",
    "usage": ".tictactoe @lawan",
    "aliases": [
      ".ttt",
      ".ttc"
    ],
    "access": "Semua",
    "desc": "Tic-Tac-Toe",
    "category": "game"
  },
  {
    "name": ".suit",
    "usage": ".suit @lawan",
    "aliases": [],
    "access": "Grup",
    "desc": "Gunting-batu-kertas",
    "category": "game"
  },
  {
    "name": ".family100",
    "usage": ".family100",
    "aliases": [],
    "access": "Semua",
    "desc": "Tebak jawaban terpopuler",
    "category": "game"
  },
  {
    "name": ".tebakgambar",
    "usage": ".tebakgambar",
    "aliases": [
      ".tg"
    ],
    "access": "Semua",
    "desc": "Tebak gambar",
    "category": "game"
  },
  {
    "name": ".tebakgenshin",
    "usage": ".tebakgenshin",
    "aliases": [
      ".tebakgi",
      ".tgi"
    ],
    "access": "Semua",
    "desc": "Tebak karakter Genshin",
    "category": "game"
  },
  {
    "name": ".tebakcharanime",
    "usage": ".tebakcharanime",
    "aliases": [
      ".tca"
    ],
    "access": "Semua",
    "desc": "Tebak karakter anime",
    "category": "game"
  },
  {
    "name": ".tebakheromlbb",
    "usage": ".tebakheromlbb",
    "aliases": [
      ".mlbb",
      ".tebakml",
      ".tebakhero"
    ],
    "access": "Semua",
    "desc": "Tebak hero MLBB",
    "category": "game"
  },
  {
    "name": ".tekateki",
    "usage": ".tekateki",
    "aliases": [],
    "access": "Semua",
    "desc": "Teka-teki",
    "category": "game"
  },
  {
    "name": ".asahotak",
    "usage": ".asahotak",
    "aliases": [],
    "access": "Semua",
    "desc": "Asah otak",
    "category": "game"
  },
  {
    "name": ".math",
    "usage": ".math <level>",
    "aliases": [
      ".matematika",
      ".hitungan"
    ],
    "access": "Semua",
    "desc": "Soal matematika",
    "category": "game"
  },
  {
    "name": ".chess",
    "usage": ".chess <elo>",
    "aliases": [],
    "access": "Semua",
    "desc": "Catur lawan AI",
    "category": "game"
  },
  {
    "name": ".ww join",
    "usage": ".ww join <nama>",
    "aliases": [],
    "access": "Grup",
    "desc": "Gabung room",
    "category": "werewolf"
  },
  {
    "name": ".ww start",
    "usage": ".ww start",
    "aliases": [],
    "access": "Grup",
    "desc": "Mulai permainan",
    "category": "werewolf"
  },
  {
    "name": ".ww info",
    "usage": ".ww info",
    "aliases": [
      ".wwstatus"
    ],
    "access": "Grup",
    "desc": "Cara main & status",
    "category": "werewolf"
  },
  {
    "name": ".ww rules",
    "usage": ".ww rules",
    "aliases": [],
    "access": "Grup",
    "desc": "Aturan main",
    "category": "werewolf"
  },
  {
    "name": ".ww cektim",
    "usage": ".ww cektim",
    "aliases": [
      ".cektim"
    ],
    "access": "Grup",
    "desc": "Status tim",
    "category": "werewolf"
  },
  {
    "name": ".ww kill",
    "usage": ".ww kill <nama>",
    "aliases": [],
    "access": "Grup",
    "desc": "(Werewolf, malam) bunuh target",
    "category": "werewolf"
  },
  {
    "name": ".ww protect",
    "usage": ".ww protect <nama>",
    "aliases": [],
    "access": "Grup",
    "desc": "(Guardian, malam) lindungi target",
    "category": "werewolf"
  },
  {
    "name": ".ww ramal",
    "usage": ".ww ramal <nama>",
    "aliases": [],
    "access": "Grup",
    "desc": "(Seer, malam) intip role target",
    "category": "werewolf"
  },
  {
    "name": ".ww vote",
    "usage": ".ww vote <nama>",
    "aliases": [],
    "access": "Grup",
    "desc": "Voting eliminasi",
    "category": "werewolf"
  },
  {
    "name": ".ww out",
    "usage": ".ww out",
    "aliases": [],
    "access": "Grup",
    "desc": "Keluar room",
    "category": "werewolf"
  },
  {
    "name": ".ww reset",
    "usage": ".ww reset",
    "aliases": [],
    "access": "Grup",
    "desc": "Reset room",
    "category": "werewolf"
  },
  {
    "name": ".ww leaderboard",
    "usage": ".ww leaderboard",
    "aliases": [],
    "access": "Grup",
    "desc": "Peringkat Werewolf",
    "category": "werewolf"
  },
  {
    "name": ".cekrole",
    "usage": ".cekrole",
    "aliases": [],
    "access": "Grup",
    "desc": "Ketik di grup game, role dikirim lewat private chat",
    "category": "werewolf"
  },
  {
    "name": ".wwhelp",
    "usage": ".wwhelp",
    "aliases": [],
    "access": "Grup",
    "desc": "Bantuan Werewolf",
    "category": "werewolf"
  },
  {
    "name": ".apakah",
    "usage": ".apakah <pertanyaan>",
    "aliases": [
      ".apa"
    ],
    "access": "Semua",
    "desc": "Jawaban acak ya atau tidak untuk pertanyaanmu",
    "category": "fun"
  },
  {
    "name": ".kerangajaib",
    "usage": ".kerangajaib <pertanyaan>",
    "aliases": [
      ".kerang"
    ],
    "access": "Semua",
    "desc": "Tanya kerang ajaib, jawabannya misterius",
    "category": "fun"
  },
  {
    "name": ".siapa",
    "usage": ".siapa <pertanyaan>",
    "aliases": [],
    "access": "Grup",
    "desc": "Pilih member grup secara acak",
    "category": "fun"
  },
  {
    "name": ".iq",
    "usage": ".iq <nama>",
    "aliases": [],
    "access": "Semua",
    "desc": "Cek IQ seseorang (cuma bercanda)",
    "category": "fun"
  },
  {
    "name": ".tebakumur",
    "usage": ".tebakumur <nama>",
    "aliases": [
      ".umur"
    ],
    "access": "Semua",
    "desc": "Tebak umur dari nama",
    "category": "fun"
  },
  {
    "name": ".tebakgender",
    "usage": ".tebakgender <nama>",
    "aliases": [
      ".gender"
    ],
    "access": "Semua",
    "desc": "Tebak gender dari nama",
    "category": "fun"
  },
  {
    "name": ".seberapagay",
    "usage": ".seberapagay",
    "aliases": [
      ".gay"
    ],
    "access": "Semua",
    "desc": "Persentase acak \"seberapa gay\" (cuma bercanda)",
    "category": "fun"
  },
  {
    "name": ".seberapalesbi",
    "usage": ".seberapalesbi",
    "aliases": [
      ".lesbi"
    ],
    "access": "Semua",
    "desc": "Persentase acak \"seberapa lesbi\" (cuma bercanda)",
    "category": "fun"
  },
  {
    "name": ".seberapaganteng",
    "usage": ".seberapaganteng",
    "aliases": [
      ".ganteng"
    ],
    "access": "Semua",
    "desc": "Persentase acak \"seberapa ganteng\" (cuma bercanda)",
    "category": "fun"
  },
  {
    "name": ".seberapacantik",
    "usage": ".seberapacantik",
    "aliases": [
      ".cantik"
    ],
    "access": "Semua",
    "desc": "Persentase acak \"seberapa cantik\" (cuma bercanda)",
    "category": "fun"
  },
  {
    "name": ".seberapaimut",
    "usage": ".seberapaimut",
    "aliases": [
      ".imut"
    ],
    "access": "Semua",
    "desc": "Persentase acak \"seberapa imut\" (cuma bercanda)",
    "category": "fun"
  },
  {
    "name": ".seberapapintar",
    "usage": ".seberapapintar",
    "aliases": [
      ".pintar"
    ],
    "access": "Semua",
    "desc": "Persentase acak \"seberapa pintar\" (cuma bercanda)",
    "category": "fun"
  },
  {
    "name": ".seberapatolol",
    "usage": ".seberapatolol",
    "aliases": [
      ".tolol"
    ],
    "access": "Semua",
    "desc": "Persentase acak \"seberapa tolol\" (cuma bercanda)",
    "category": "fun"
  },
  {
    "name": ".seberapagila",
    "usage": ".seberapagila",
    "aliases": [
      ".gila"
    ],
    "access": "Semua",
    "desc": "Persentase acak \"seberapa gila\" (cuma bercanda)",
    "category": "fun"
  },
  {
    "name": ".register",
    "usage": ".register <nama>",
    "aliases": [
      ".daftar",
      ".reg"
    ],
    "access": "Semua",
    "desc": "Daftar akun RPG",
    "category": "rpg"
  },
  {
    "name": ".unreg",
    "usage": ".unreg",
    "aliases": [
      ".unregister",
      ".bataldaftar"
    ],
    "access": "RPG",
    "desc": "Hapus pendaftaran",
    "category": "rpg"
  },
  {
    "name": ".profile",
    "usage": ".profile",
    "aliases": [
      ".me",
      ".inv",
      ".inventory"
    ],
    "access": "RPG",
    "desc": "Profil & inventory",
    "category": "rpg"
  },
  {
    "name": ".level",
    "usage": ".level",
    "aliases": [],
    "access": "RPG",
    "desc": "Info level",
    "category": "rpg"
  },
  {
    "name": ".exp",
    "usage": ".exp",
    "aliases": [],
    "access": "RPG",
    "desc": "Info EXP",
    "category": "rpg"
  },
  {
    "name": ".limit",
    "usage": ".limit",
    "aliases": [
      ".ceklimit",
      ".sisalimit"
    ],
    "access": "RPG",
    "desc": "Cek limit",
    "category": "rpg"
  },
  {
    "name": ".money",
    "usage": ".money",
    "aliases": [],
    "access": "RPG",
    "desc": "Cek saldo",
    "category": "rpg"
  },
  {
    "name": ".adventure",
    "usage": ".adventure",
    "aliases": [
      ".adv"
    ],
    "access": "RPG",
    "desc": "Petualangan",
    "category": "rpg"
  },
  {
    "name": ".mining",
    "usage": ".mining",
    "aliases": [
      ".tambang"
    ],
    "access": "RPG",
    "desc": "Menambang",
    "category": "rpg"
  },
  {
    "name": ".fishing",
    "usage": ".fishing",
    "aliases": [
      ".mancing"
    ],
    "access": "RPG",
    "desc": "Memancing",
    "category": "rpg"
  },
  {
    "name": ".kolam",
    "usage": ".kolam",
    "aliases": [],
    "access": "RPG",
    "desc": "Kolam ikan & umpan",
    "category": "rpg"
  },
  {
    "name": ".hunt",
    "usage": ".hunt",
    "aliases": [
      ".berburu"
    ],
    "access": "RPG",
    "desc": "Berburu",
    "category": "rpg"
  },
  {
    "name": ".heal",
    "usage": ".heal",
    "aliases": [],
    "access": "RPG",
    "desc": "Pulihkan HP dengan potion",
    "category": "rpg"
  },
  {
    "name": ".craft",
    "usage": ".craft <sword|armor|rod>",
    "aliases": [
      ".create",
      ".bikin"
    ],
    "access": "RPG",
    "desc": "Buat equipment",
    "category": "rpg"
  },
  {
    "name": ".upgrade",
    "usage": ".upgrade <item>",
    "aliases": [],
    "access": "RPG",
    "desc": "Upgrade equipment",
    "category": "rpg"
  },
  {
    "name": ".repair",
    "usage": ".repair <item>",
    "aliases": [],
    "access": "RPG",
    "desc": "Perbaiki equipment",
    "category": "rpg"
  },
  {
    "name": ".equipment",
    "usage": ".equipment",
    "aliases": [
      ".equip",
      ".gear"
    ],
    "access": "RPG",
    "desc": "Lihat & ganti equipment",
    "category": "rpg"
  },
  {
    "name": ".buff",
    "usage": ".buff",
    "aliases": [
      ".buffs",
      ".effect"
    ],
    "access": "RPG",
    "desc": "Buff aktif",
    "category": "rpg"
  },
  {
    "name": ".shop",
    "usage": ".shop",
    "aliases": [],
    "access": "RPG",
    "desc": "Toko",
    "category": "rpg"
  },
  {
    "name": ".buy",
    "usage": ".buy <item> <jumlah>",
    "aliases": [],
    "access": "RPG",
    "desc": "Beli item",
    "category": "rpg"
  },
  {
    "name": ".sell",
    "usage": ".sell <item> <jumlah>",
    "aliases": [],
    "access": "RPG",
    "desc": "Jual item",
    "category": "rpg"
  },
  {
    "name": ".transfer",
    "usage": ".transfer <item> <jumlah> @tag",
    "aliases": [
      ".tf"
    ],
    "access": "RPG",
    "desc": "Kirim item/uang",
    "category": "rpg"
  },
  {
    "name": ".invest",
    "usage": ".invest <tipe> <jumlah>",
    "aliases": [
      ".investasi"
    ],
    "access": "RPG",
    "desc": "Investasi (.invest list untuk lihat tipe)",
    "category": "rpg"
  },
  {
    "name": ".tarik",
    "usage": ".tarik",
    "aliases": [
      ".wd"
    ],
    "access": "RPG",
    "desc": "Tarik investasi",
    "category": "rpg"
  },
  {
    "name": ".maling",
    "usage": ".maling @tag",
    "aliases": [
      ".curi",
      ".steal"
    ],
    "access": "RPG",
    "desc": "Curi dari user lain",
    "category": "rpg"
  },
  {
    "name": ".rampok",
    "usage": ".rampok <nominal>",
    "aliases": [
      ".merampok"
    ],
    "access": "RPG",
    "desc": "Rampok bank (min Rp1.000, berisiko)",
    "category": "rpg"
  },
  {
    "name": ".top",
    "usage": ".top <kategori>",
    "aliases": [
      ".leaderboard",
      ".lb",
      ".rank"
    ],
    "access": "RPG",
    "desc": "Leaderboard",
    "category": "rpg"
  },
  {
    "name": ".openbox",
    "usage": ".openbox <box>",
    "aliases": [
      ".open",
      ".buka"
    ],
    "access": "RPG",
    "desc": "Buka lootbox",
    "category": "rpg"
  },
  {
    "name": ".daily",
    "usage": ".daily",
    "aliases": [
      ".weekly",
      ".monthly",
      ".yearly",
      ".claim"
    ],
    "access": "RPG",
    "desc": "Klaim hadiah berkala",
    "category": "rpg"
  },
  {
    "name": ".lotre",
    "usage": ".lotre",
    "aliases": [
      ".lotere"
    ],
    "access": "RPG",
    "desc": "Undian lotre",
    "category": "rpg"
  },
  {
    "name": ".gambling",
    "usage": ".gambling <bet>",
    "aliases": [
      ".judi",
      ".slot"
    ],
    "access": "RPG",
    "desc": "Taruhan & slot",
    "category": "rpg"
  },
  {
    "name": ".gacha",
    "usage": ".gacha",
    "aliases": [
      ".pull"
    ],
    "access": "RPG",
    "desc": "Tarik gacha (butuh tiket)",
    "category": "rpg"
  },
  {
    "name": ".gachainfo",
    "usage": ".gachainfo",
    "aliases": [
      ".ginfo",
      ".gacha-info"
    ],
    "access": "RPG",
    "desc": "Rate gacha",
    "category": "rpg"
  },
  {
    "name": ".gachadex",
    "usage": ".gachadex",
    "aliases": [
      ".igacha",
      ".gcollection"
    ],
    "access": "RPG",
    "desc": "Koleksi gacha",
    "category": "rpg"
  },
  {
    "name": ".kick",
    "usage": ".kick @tag",
    "aliases": [],
    "access": "Admin",
    "desc": "Keluarkan member",
    "category": "admin"
  },
  {
    "name": ".adduser",
    "usage": ".adduser <nomor>",
    "aliases": [],
    "access": "Admin",
    "desc": "Tambah member",
    "category": "admin"
  },
  {
    "name": ".promote",
    "usage": ".promote @tag",
    "aliases": [],
    "access": "Admin",
    "desc": "Jadikan admin",
    "category": "admin"
  },
  {
    "name": ".demote",
    "usage": ".demote @tag",
    "aliases": [],
    "access": "Admin",
    "desc": "Turunkan admin",
    "category": "admin"
  },
  {
    "name": ".del",
    "usage": ".del",
    "aliases": [
      ".delete",
      ".d"
    ],
    "access": "Admin",
    "desc": "Hapus pesan (reply pesannya)",
    "category": "admin"
  },
  {
    "name": ".hidetag",
    "usage": ".hidetag <pesan>",
    "aliases": [
      ".h",
      ".ht"
    ],
    "access": "Admin / Owner",
    "desc": "Tag semua tanpa mention terlihat",
    "category": "admin"
  },
  {
    "name": ".tagall",
    "usage": ".tagall <pesan>",
    "aliases": [
      ".everyone",
      ".announcement"
    ],
    "access": "Grup",
    "desc": "Tag semua member",
    "category": "admin"
  },
  {
    "name": ".tagadmin",
    "usage": ".tagadmin",
    "aliases": [
      ".admins",
      ".adminlist"
    ],
    "access": "Grup",
    "desc": "Tag semua admin",
    "category": "admin"
  },
  {
    "name": ".list",
    "usage": ".list",
    "aliases": [
      ".members"
    ],
    "access": "Grup",
    "desc": "Status registrasi member",
    "category": "admin"
  }
];
