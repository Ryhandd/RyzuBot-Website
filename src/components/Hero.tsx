import Image from "next/image";
import Link from "next/link";
import avatar from "../../public/ryzubot.jpg";
import { SITE } from "@/lib/site";
import { BotStatus } from "./BotStatus";
import { Icon } from "./Icon";

const ORBIT = [
  { cmd: ".tt", label: "TikTok", pos: "left-[-6%] top-[14%]", delay: "0s" },
  { cmd: ".s", label: "Sticker", pos: "right-[-8%] top-[22%]", delay: "-1.5s" },
  { cmd: ".ai", label: "Tanya AI", pos: "left-[-10%] bottom-[22%]", delay: "-3s" },
  { cmd: ".chess", label: "Catur", pos: "right-[-4%] bottom-[12%]", delay: "-4.5s" },
];

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-16 px-6 pb-20 pt-16 sm:pt-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
      <div className="text-center lg:text-left">
        <BotStatus />
        <h1 className="mt-7 font-display text-[clamp(2.6rem,7vw,5.2rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
          Asisten WhatsApp yang <span className="text-aurora">bisa segalanya.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-fg-2 lg:mx-0">
          Download video, bikin sticker, tanya AI, main game, sampai jalanin RPG bareng grup. Cukup ketik satu perintah, {SITE.name} langsung balas.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start">
          <a
            href={SITE.waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex h-13 items-center gap-2.5 overflow-hidden rounded-full bg-fg px-7 font-semibold text-ink transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-10px_rgb(46_230_166/0.75)]"
          >
            <span className="absolute inset-0 -translate-x-full bg-[linear-gradient(100deg,transparent,rgb(46_230_166/0.35),transparent)] transition-transform duration-700 group-hover:translate-x-full" />
            <Icon name="chat" />
            Chat di WhatsApp
          </a>
          <Link
            href="/commands"
            className="glass inline-flex h-13 items-center gap-2 rounded-full px-7 font-semibold transition hover:bg-white/[0.08]"
          >
            Lihat {SITE.commandCount} command
            <Icon name="arrow" className="size-4" />
          </Link>
        </div>
        <p className="mt-7 flex flex-wrap items-center justify-center gap-1.5 text-sm text-fg-3 lg:justify-start">
          Prefix bebas:
          {SITE.prefixes.map((p) => (
            <kbd key={p} className="rounded-md border border-line bg-white/[0.05] px-2 py-0.5 font-mono text-fg">
              {p}
            </kbd>
          ))}
        </p>
      </div>

      {/* Avatar dengan cincin aurora dan chip command yang mengorbit */}
      <div className="relative mx-auto aspect-square w-full max-w-[420px]">
        <div className="absolute inset-[6%] animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,var(--color-mint),var(--color-azure),var(--color-violet),var(--color-rose),var(--color-mint))] opacity-80 blur-2xl" />
        <div className="absolute inset-0 animate-spin-slower rounded-full border border-dashed border-white/15" />
        <div className="absolute inset-[12%] rounded-full border border-white/10" />
        <div className="absolute inset-[16%] animate-float">
          <div className="relative size-full rounded-full bg-[conic-gradient(from_180deg,var(--color-mint),var(--color-azure),var(--color-violet),var(--color-mint))] p-[3px] shadow-[0_30px_80px_-20px_rgb(91_140_255/0.7)]">
            <Image
              src={avatar}
              alt={`Foto profil ${SITE.name}`}
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 300px, 70vw"
              className="size-full rounded-full object-cover"
            />
            <span className="absolute bottom-[8%] right-[8%] grid size-12 place-items-center rounded-full border-4 border-ink bg-mint text-ink shadow-[0_0_24px_var(--color-mint)]">
              <Icon name="chat" className="size-5" />
            </span>
          </div>
        </div>

        {ORBIT.map((o) => (
          <span
            key={o.cmd}
            style={{ animationDelay: o.delay }}
            className={`glass absolute ${o.pos} hidden animate-float items-center gap-2 rounded-2xl bg-ink/60 px-3.5 py-2 text-sm shadow-xl sm:inline-flex`}
          >
            <code className="font-mono font-semibold text-mint">{o.cmd}</code>
            <span className="text-fg-2">{o.label}</span>
          </span>
        ))}
      </div>
    </section>
  );
}
