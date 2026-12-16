# RyzuBot Website

Website resmi [RyzuBot](https://github.com/Ryhandd/RyzuBot), bot WhatsApp serba bisa.
Live di **https://ryzubot.vercel.app**.

Dibangun dengan Next.js (App Router), TypeScript, dan Tailwind CSS v4.

## Halaman

| Path | Isi |
|---|---|
| `/` | Beranda: hero, fitur (bento), demo chat interaktif, cara pakai, FAQ |
| `/commands` | Semua command bot, bisa dicari dan difilter (`/commands?cat=sticker`, `/commands?q=tiktok`) |
| `/api/status` | Status bot (online/uptime) lewat proxy ke endpoint `/health` bot |

## Menjalankan di lokal

Butuh Node.js 20.9 atau lebih baru.

```bash
npm install
npm run dev        # http://localhost:3000
```

Perintah lain: `npm run build`, `npm run lint`, `npm run typecheck`.

## Variabel environment

Salin `.env.example` ke `.env.local` (lokal) atau isi di Vercel
(**Project → Settings → Environment Variables**).

| Nama | Wajib | Fungsi |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | tidak | URL website untuk meta tag dan sitemap. Default `https://ryzubot.vercel.app`. Ganti saat pindah ke domain `.web.id`. |
| `BOT_HEALTH_URL` | tidak | Alamat server bot, mis. `http://1.2.3.4:3000`. Kalau diisi, beranda menampilkan status **online** dan uptime bot. Kalau kosong, bagian itu otomatis disembunyikan. |

## Memperbarui daftar command

Daftar command diambil dari `docs/COMMANDS.md` di repo bot. Setelah menambah
atau mengubah command di bot:

```bash
npm run commands:sync
```

Script ini membaca repo bot di `../../Projek/RyzuBot` (ubah dengan env
`RYZUBOT_DIR`) dan menulis ulang `src/data/commands.generated.ts`. Commit file
hasilnya. Command khusus owner sengaja tidak ditampilkan di website.

## Struktur

```
src/
  app/          # halaman, API status, metadata, OG image, sitemap
  components/   # Hero, Features, ChatDemo, CommandExplorer, dll.
  data/         # data command (hasil generate) dan tipe
  lib/          # konfigurasi situs (nomor WA, URL) dan hook
scripts/        # sync-commands.mjs
public/         # foto profil bot
```

Nomor WhatsApp bot dan link lain diatur di `src/lib/site.ts`.

## Deploy ke Vercel

1. Buka https://vercel.com/new dan import repo `Ryhandd/RyzuBot-Website`.
2. Framework otomatis terdeteksi sebagai Next.js. Tidak perlu ubah pengaturan build.
3. (Opsional) isi environment variable di atas.
4. Klik **Deploy**. Atur nama project `ryzubot` supaya URL-nya `ryzubot.vercel.app`.

## Lisensi

MIT · dibuat oleh Ryzu
