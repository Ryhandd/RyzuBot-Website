"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES, COMMANDS } from "@/data/commands.generated";
import type { BotCommand, CategoryId } from "@/data/types";
import { waText } from "@/lib/site";
import { Icon } from "./Icon";

const ACCESS_STYLE: Record<string, string> = {
  Semua: "border-mint/30 text-mint",
  Grup: "border-azure/40 text-azure",
  Admin: "border-rose/40 text-rose",
  RPG: "border-amber-300/40 text-amber-300",
};

const norm = (s: string) => s.toLowerCase().normalize("NFKD");

function matches(c: BotCommand, q: string) {
  if (!q) return true;
  const hay = norm([c.usage, c.aliases.join(" "), c.desc, c.category].join(" "));
  return norm(q).split(/\s+/).every((w) => hay.includes(w));
}

export function CommandExplorer() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const inputRef = useRef<HTMLInputElement>(null);

  const initialCat = params.get("cat");
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [cat, setCat] = useState<CategoryId | "all">(
    CATEGORIES.some((c) => c.id === initialCat) ? (initialCat as CategoryId) : "all",
  );
  const q = useDeferredValue(query.trim());

  // Simpan filter di URL supaya bisa dibagikan, mis. /commands?cat=sticker
  useEffect(() => {
    const sp = new URLSearchParams();
    if (q) sp.set("q", q);
    if (cat !== "all") sp.set("cat", cat);
    const next = sp.toString();
    router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false });
  }, [q, cat, pathname, router]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === "/" && !["INPUT", "TEXTAREA"].includes(t.tagName)) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const bySearch = useMemo(() => COMMANDS.filter((c) => matches(c, q)), [q]);
  const results = useMemo(() => bySearch.filter((c) => cat === "all" || c.category === cat), [bySearch, cat]);
  const countFor = (id: CategoryId | "all") => (id === "all" ? bySearch.length : bySearch.filter((c) => c.category === id).length);
  const label = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)?.label ?? id;

  return (
    <div>
      <div className="glass sticky top-24 z-20 rounded-3xl bg-ink/75 p-3 shadow-[0_20px_60px_-20px_rgb(0_0_0/0.7)]">
        <label className="flex h-14 items-center gap-3 rounded-2xl border border-line bg-white/[0.04] px-4 focus-within:border-mint/50">
          <Icon name="search" className="size-5 text-fg-3" />
          <span className="sr-only">Cari command</span>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari command, alias, atau fungsi (mis. tiktok, sticker, cuaca)"
            className="h-full min-w-0 flex-1 bg-transparent text-base text-fg outline-none placeholder:text-fg-3"
            autoComplete="off"
            spellCheck={false}
          />
          <kbd className="hidden rounded-md border border-line px-2 py-0.5 font-mono text-xs text-fg-3 sm:block">/</kbd>
        </label>
        <div role="group" aria-label="Filter kategori" className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
          {(["all", ...CATEGORIES.map((c) => c.id)] as const).map((id) => {
            const active = cat === id;
            const n = countFor(id);
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => setCat(id)}
                className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition ${
                  active ? "border-mint/50 bg-mint/15 text-fg" : "border-line text-fg-2 hover:bg-white/[0.06] hover:text-fg"
                } ${n === 0 && !active ? "opacity-40" : ""}`}
              >
                {id === "all" ? "Semua" : label(id)}
                <span className="rounded-full bg-white/[0.08] px-1.5 text-xs tabular-nums">{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-6 text-sm text-fg-3" aria-live="polite">
        {results.length} command ditemukan{q ? ` untuk "${q}"` : ""}
        {cat !== "all" ? ` di ${label(cat)}` : ""}
      </p>

      {results.length ? (
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {results.map((c) => (
            <CommandCard key={`${c.category}-${c.usage}`} c={c} categoryLabel={label(c.category)} />
          ))}
        </ul>
      ) : (
        <div className="glass mt-4 rounded-3xl p-12 text-center">
          <p className="font-semibold">Tidak ada command yang cocok.</p>
          <p className="mt-2 text-fg-2">Coba kata lain, atau ketik .menu ke bot untuk melihat semua menu.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCat("all");
            }}
            className="mt-6 inline-flex h-11 items-center rounded-full border border-line px-5 text-sm font-semibold hover:bg-white/[0.06]"
          >
            Reset pencarian
          </button>
        </div>
      )}
    </div>
  );
}

function CommandCard({ c, categoryLabel }: { c: BotCommand; categoryLabel: string }) {
  const [copied, setCopied] = useState(false);
  const accessKey = Object.keys(ACCESS_STYLE).find((k) => c.access.startsWith(k));

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(c.usage);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard ditolak browser: abaikan */
    }
  };

  return (
    <li className="glass group flex flex-col rounded-2xl p-5 transition hover:border-white/20">
      <div className="flex items-start justify-between gap-3">
        <code className="break-all font-mono text-[15px] font-semibold text-mint">{c.usage}</code>
        <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs ${accessKey ? ACCESS_STYLE[accessKey] : "border-line text-fg-2"}`}>
          {c.access}
        </span>
      </div>
      <p className="mt-2 text-[15px] leading-relaxed text-fg-2">{c.desc}</p>
      {c.aliases.length > 0 && (
        <p className="mt-3 text-xs text-fg-3">
          Alias:{" "}
          {c.aliases.map((a) => (
            <code key={a} className="mr-1.5 rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-fg-2">
              {a}
            </code>
          ))}
        </p>
      )}
      <div className="mt-auto flex items-center justify-between gap-2 pt-4">
        <span className="text-xs text-fg-3">{categoryLabel}</span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={copy}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-xs font-semibold text-fg-2 transition hover:text-fg"
            aria-label={`Salin ${c.usage}`}
          >
            <Icon name={copied ? "check" : "copy"} className={`size-3.5 ${copied ? "text-mint" : ""}`} />
            {copied ? "Tersalin" : "Salin"}
          </button>
          <a
            href={waText(`${c.name} `)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white/[0.08] px-3 text-xs font-semibold transition hover:bg-mint hover:text-ink"
            aria-label={`Coba ${c.name} di WhatsApp`}
          >
            Coba <Icon name="arrow" className="size-3.5" />
          </a>
        </div>
      </div>
    </li>
  );
}
