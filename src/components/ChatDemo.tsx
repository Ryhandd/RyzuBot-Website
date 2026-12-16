"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import avatar from "../../public/ryzubot.jpg";
import { SITE, waText } from "@/lib/site";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Icon, type IconName } from "./Icon";

type Msg =
  | { from: "me" | "bot"; text: string }
  | { from: "bot"; card: { icon: IconName; title: string; meta: string } }
  | { from: "bot"; sticker: string };

const SCENES: { id: string; label: string; icon: IconName; try: string; msgs: Msg[] }[] = [
  {
    id: "download",
    label: "Download",
    icon: "download",
    try: ".tt ",
    msgs: [
      { from: "me", text: ".tt https://vt.tiktok.com/ZSxxxx" },
      { from: "bot", text: "Sip, lagi diunduh tanpa watermark..." },
      { from: "bot", card: { icon: "download", title: "video_tiktok.mp4", meta: "Video + audio asli · 2,1 detik" } },
    ],
  },
  {
    id: "sticker",
    label: "Sticker",
    icon: "sticker",
    try: ".brat ",
    msgs: [
      { from: "me", text: ".brat lagi males ngoding" },
      { from: "bot", sticker: "lagi males ngoding" },
      { from: "me", text: "*kirim foto kucing* .s" },
      { from: "bot", sticker: "meong!" },
    ],
  },
  {
    id: "ai",
    label: "Tanya AI",
    icon: "spark",
    try: ".ai ",
    msgs: [
      { from: "me", text: ".ai kasih 3 ide nama grup kelas yang lucu" },
      { from: "bot", text: "1. Kelas Rebahan Elite\n2. Squad Anti Remed\n3. XII Santuy Tapi Lulus" },
      { from: "me", text: ".ai yang nomor 2 artinya apa?" },
      { from: "bot", text: "Artinya kalian kompak belajar biar nggak ada yang ikut remedial." },
    ],
  },
  {
    id: "game",
    label: "Game",
    icon: "dice",
    try: ".family100",
    msgs: [
      { from: "me", text: ".family100" },
      { from: "bot", text: "Sebutkan benda yang ada di dalam tas sekolah!\n(5 jawaban · 60 detik)" },
      { from: "me", text: "buku" },
      { from: "bot", text: "Benar! \"Buku\" ada di urutan #1. +20 poin" },
    ],
  },
];

export function ChatDemo() {
  const [scene, setScene] = useState(0);
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  const boxRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const msgs = SCENES[scene].msgs;
  // Tanpa animasi: semua pesan langsung tampil.
  const shown = reduced ? msgs.length : step;
  const typing = visible && !reduced && shown < msgs.length && msgs[shown].from === "bot";

  // Mulai jalan hanya saat terlihat di layar.
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Memutar percakapan satu pesan demi satu, lalu pindah ke contoh berikutnya.
  useEffect(() => {
    if (!visible || reduced) return;
    if (step >= msgs.length) {
      const t = setTimeout(() => {
        setScene((s) => (s + 1) % SCENES.length);
        setStep(0);
      }, 4200);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep((n) => n + 1), msgs[step].from === "bot" ? 1100 : 650);
    return () => clearTimeout(t);
  }, [visible, reduced, step, msgs]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: reduced ? "auto" : "smooth" });
  }, [shown, typing, reduced]);

  const pick = (i: number) => {
    setScene(i);
    setStep(0);
  };

  return (
    <div ref={boxRef} className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <div role="tablist" aria-label="Pilih contoh" className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2">
          {SCENES.map((s, i) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={scene === i}
              onClick={() => pick(i)}
              className={`flex min-h-14 items-center gap-3 rounded-2xl border px-4 text-left font-semibold transition ${
                scene === i ? "border-mint/50 bg-mint/10 text-fg" : "border-line bg-white/[0.03] text-fg-2 hover:bg-white/[0.06] hover:text-fg"
              }`}
            >
              <Icon name={s.icon} className={`size-5 shrink-0 ${scene === i ? "text-mint" : ""}`} />
              {s.label}
            </button>
          ))}
        </div>
        <p className="mt-6 text-fg-2">
          Ini cuma simulasi. Mau coba beneran? Buka chat dengan perintah{" "}
          <code className="rounded-md bg-white/[0.07] px-1.5 py-0.5 font-mono text-mint">{SCENES[scene].try.trim()}</code> yang sudah terisi.
        </p>
        <a
          href={waText(SCENES[scene].try)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-fg px-6 font-semibold text-ink transition hover:-translate-y-0.5"
        >
          Coba di WhatsApp <Icon name="arrow" className="size-4" />
        </a>
      </div>

      {/* Jendela chat */}
      <div className="glass relative mx-auto w-full max-w-md overflow-hidden rounded-[2rem] bg-ink/60 shadow-[0_40px_100px_-30px_rgb(91_140_255/0.55)]">
        <div className="flex items-center gap-3 border-b border-line bg-white/[0.03] px-5 py-4">
          <Image src={avatar} alt="" width={40} height={40} className="size-10 rounded-full" />
          <div className="leading-tight">
            <div className="font-semibold">{SITE.name}</div>
            <div className="text-xs text-mint">{typing ? "sedang mengetik..." : "online"}</div>
          </div>
        </div>
        <div ref={listRef} className="flex h-[380px] flex-col gap-2.5 overflow-y-auto p-5" aria-live="polite">
          {msgs.slice(0, shown).map((m, i) => (
            <Bubble key={`${scene}-${i}`} msg={m} />
          ))}
          {typing && (
            <div className="flex w-16 items-center justify-center gap-1 self-start rounded-2xl rounded-bl-md border border-line bg-white/[0.07] py-3.5" aria-label="Bot sedang mengetik">
              {[0, 150, 300].map((d) => (
                <span key={d} className="size-1.5 animate-bounce rounded-full bg-fg-2" style={{ animationDelay: `${d}ms` }} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Bubble({ msg }: { msg: Msg }) {
  const base = "max-w-[82%] animate-bubble whitespace-pre-line text-[15px] leading-snug";
  if ("sticker" in msg) {
    return (
      <div className={`${base} grid size-32 rotate-[-4deg] place-items-center self-start rounded-3xl bg-[linear-gradient(135deg,var(--color-violet),var(--color-azure))] p-3 text-center font-display text-lg font-semibold text-white shadow-lg`}>
        {msg.sticker}
      </div>
    );
  }
  if ("card" in msg) {
    return (
      <div className={`${base} flex items-center gap-3 self-start rounded-2xl rounded-bl-md border border-line bg-white/[0.07] p-3`}>
        <span className="grid size-11 place-items-center rounded-xl bg-mint/15 text-mint">
          <Icon name={msg.card.icon} />
        </span>
        <span>
          <span className="block font-semibold">{msg.card.title}</span>
          <span className="text-xs text-fg-2">{msg.card.meta}</span>
        </span>
      </div>
    );
  }
  return msg.from === "me" ? (
    <div className={`${base} self-end rounded-2xl rounded-br-md bg-[linear-gradient(120deg,var(--color-mint),var(--color-azure))] px-4 py-2.5 font-medium text-ink`}>{msg.text}</div>
  ) : (
    <div className={`${base} self-start rounded-2xl rounded-bl-md border border-line bg-white/[0.07] px-4 py-2.5`}>{msg.text}</div>
  );
}
