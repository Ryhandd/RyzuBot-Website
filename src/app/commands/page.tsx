import type { Metadata } from "next";
import { Suspense } from "react";
import { CommandExplorer } from "@/components/CommandExplorer";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Daftar Command",
  description: `Semua ${SITE.commandCount} command RyzuBot: downloader, sticker, AI, tools, game, Werewolf, RPG, dan admin grup. Cari, salin, dan langsung coba di WhatsApp.`,
  alternates: { canonical: "/commands" },
};

export default function CommandsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-10 pt-16 sm:pt-20">
      <header className="max-w-2xl">
        <span className="eyebrow">Daftar command · v{SITE.version}</span>
        <h1 className="mt-5 font-display text-[clamp(2.4rem,6vw,4.2rem)] font-semibold leading-[1.03] tracking-[-0.045em]">
          {SITE.commandCount} command, <span className="text-aurora">tinggal ketik.</span>
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-fg-2">
          Cari berdasarkan nama, alias, atau fungsi. Klik <b className="text-fg">Coba</b> untuk membuka chat dengan command yang sudah terisi.
          Prefix <code className="font-mono text-mint">{SITE.prefixes.join(" ")}</code> bisa dipakai bergantian.
        </p>
      </header>
      <div className="mt-12">
        <Suspense fallback={<div className="glass h-40 animate-pulse rounded-3xl" />}>
          <CommandExplorer />
        </Suspense>
      </div>
    </div>
  );
}
