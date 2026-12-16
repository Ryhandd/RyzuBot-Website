import Link from "next/link";
import { COMMANDS } from "@/data/commands.generated";
import type { CategoryId } from "@/data/types";
import { Icon, type IconName } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./SpotlightCard";

const count = (id: CategoryId) => COMMANDS.filter((c) => c.category === id).length;

function Tile({
  icon,
  title,
  text,
  cat,
  accent = "text-mint",
  children,
}: {
  icon: IconName;
  title: string;
  text: string;
  cat?: CategoryId;
  accent?: string;
  children?: React.ReactNode;
}) {
  return (
    <SpotlightCard className="flex h-full flex-col p-7">
      <div className="flex items-start justify-between">
        <span className={`grid size-12 place-items-center rounded-2xl border border-line bg-white/[0.06] ${accent}`}>
          <Icon name={icon} className="size-6" />
        </span>
        {cat && (
          <Link
            href={`/commands?cat=${cat}`}
            className="relative z-10 rounded-full border border-line px-3 py-1 text-xs text-fg-2 transition hover:border-mint/50 hover:text-mint"
          >
            {count(cat)} command
          </Link>
        )}
      </div>
      <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">{title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-fg-2">{text}</p>
      {children}
    </SpotlightCard>
  );
}

const PLATFORMS = ["YouTube", "TikTok", "Instagram", "Facebook", "Spotify", "MediaFire", "Scribd"];

export function Features() {
  return (
    <section id="fitur" className="mx-auto max-w-6xl scroll-mt-28 px-6 pt-32">
      <SectionHeading eyebrow="Fitur" title={<>Satu kontak, <span className="text-aurora">banyak kemampuan.</span></>}>
        Semua fitur jalan lewat chat biasa, di grup maupun private chat. Tanpa aplikasi tambahan.
      </SectionHeading>

      <div className="mt-14 grid gap-4 md:grid-cols-6">
        <Reveal className="md:col-span-4">
          <Tile icon="download" title="Downloader tanpa ribet" text="Kirim link, bot balas dengan file-nya. TikTok tanpa watermark lengkap dengan audio asli, ada provider cadangan dan yt-dlp kalau satu sumber mati." cat="downloader">
            <div className="mt-6 flex flex-wrap gap-2">
              {PLATFORMS.map((p) => (
                <span key={p} className="rounded-full border border-line bg-white/[0.05] px-3 py-1.5 text-xs text-fg-2">
                  {p}
                </span>
              ))}
            </div>
          </Tile>
        </Reveal>
        <Reveal className="md:col-span-2" delay={80}>
          <Tile icon="spark" title="AI bawaan" text="Tanya jawab, chatbot Shimi & Simi, buat gambar, perjelas foto buram, dan text-to-speech." cat="ai" accent="text-violet">
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-12 size-48 rounded-full bg-[radial-gradient(circle_at_35%_35%,var(--color-violet),var(--color-azure)_45%,transparent_70%)] opacity-50 blur-sm" />
          </Tile>
        </Reveal>

        <Reveal className="md:col-span-2" delay={0}>
          <Tile icon="sticker" title="Sticker apa saja" text="Foto & video jadi sticker, meme, brat, quote card, sampai sticker bersuara 25 detik." cat="sticker" accent="text-rose" />
        </Reveal>
        <Reveal className="md:col-span-2" delay={80}>
          <Tile icon="dice" title="Game seru" text="Catur lawan AI, Family 100, tebak gambar, tic-tac-toe, dan Werewolf multiplayer." cat="game" accent="text-azure" />
        </Reveal>
        <Reveal className="md:col-span-2" delay={160}>
          <Tile icon="sword" title="RPG & ekonomi" text="Adventure, mining, fishing, crafting, investasi, gacha, dan leaderboard." cat="rpg" accent="text-amber-300">
            <div className="mt-5" aria-hidden="true">
              <div className="flex justify-between text-xs text-fg-3">
                <span>Level 27</span>
                <span>EXP 71%</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/[0.07]">
                <div className="h-full w-[71%] rounded-full bg-[linear-gradient(90deg,var(--color-mint),var(--color-azure))]" />
              </div>
            </div>
          </Tile>
        </Reveal>

        <Reveal className="md:col-span-3">
          <Tile icon="users" title="Admin grup lebih ringan" text="Kick, add, promote, tagall, hidetag, hapus pesan. Grup ramai tetap tertib." cat="admin" />
        </Reveal>
        <Reveal className="md:col-span-3" delay={80}>
          <Tile icon="tool" title="Tools harian" text="Cuaca, kurs, terjemahan, kamus KBBI, kalkulator, QR code, screenshot website, dan cek akun game." cat="tools" accent="text-azure" />
        </Reveal>

        <Reveal className="md:col-span-6">
          <SpotlightCard tilt={false} className="grid gap-6 p-7 sm:grid-cols-3">
            {[
              { icon: "db" as const, t: "Sesi aman di MongoDB", d: "Pindah server atau redeploy tanpa scan ulang." },
              { icon: "pulse" as const, t: "Dipantau 24/7", d: "Health check otomatis memastikan bot tetap tersambung." },
              { icon: "shield" as const, t: "Anti dobel instance", d: "Satu nomor tidak bisa dipakai dua bot sekaligus." },
            ].map((f) => (
              <div key={f.t} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl border border-line bg-white/[0.06] text-mint">
                  <Icon name={f.icon} />
                </span>
                <div>
                  <h3 className="font-semibold">{f.t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-fg-2">{f.d}</p>
                </div>
              </div>
            ))}
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
