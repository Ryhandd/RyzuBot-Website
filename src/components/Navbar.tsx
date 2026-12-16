"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import avatar from "../../public/ryzubot.jpg";
import { SITE } from "@/lib/site";
import { Icon } from "./Icon";

const LINKS = [
  { href: "/#fitur", label: "Fitur" },
  { href: "/#demo", label: "Demo" },
  { href: "/#cara", label: "Cara Pakai" },
  { href: "/commands", label: "Command" },
  { href: "/#faq", label: "FAQ" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-3 z-50 px-4 sm:top-4">
      <nav
        aria-label="Navigasi utama"
        className={`mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border pl-3 pr-2 transition-all duration-300 ${
          scrolled || open ? "border-line bg-ink/70 shadow-[0_10px_40px_-12px_rgb(0_0_0/0.6)] backdrop-blur-xl" : "border-transparent bg-transparent"
        }`}
      >
        <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-semibold" onClick={() => setOpen(false)}>
          <Image src={avatar} alt="" width={36} height={36} className="size-9 rounded-full ring-2 ring-mint/60" priority />
          {SITE.name}
        </Link>

        <div className="hidden items-center gap-1 text-sm text-fg-2 md:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full px-3.5 py-2 transition-colors hover:bg-white/[0.07] hover:text-fg">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={SITE.waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-semibold text-ink transition hover:-translate-y-px hover:shadow-[0_10px_30px_-8px_rgb(46_230_166/0.7)]"
          >
            <Icon name="chat" className="size-4" />
            <span className="hidden sm:inline">Chat Bot</span>
            <span className="sm:hidden">Chat</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-full border border-line text-fg md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Tutup menu" : "Buka menu"}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="glass mx-auto mt-2 max-w-6xl rounded-3xl bg-ink/85 p-2 md:hidden">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center justify-between rounded-2xl px-4 text-fg-2 hover:bg-white/[0.06] hover:text-fg"
            >
              {l.label}
              <Icon name="arrow" className="size-4" />
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
