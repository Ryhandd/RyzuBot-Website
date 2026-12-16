import Link from "next/link";

const ROW_A = [".play", ".tiktok", ".sticker", ".ai", ".brat", ".remini", ".spotify", ".qc", ".instagram", ".aiimg", ".sa", ".toimg"];
const ROW_B = [".chess", ".family100", ".adventure", ".mining", ".cuaca", ".kurs", ".translate", ".tebakgambar", ".hidetag", ".qr", ".fishing", ".gacha"];

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const loop = [...items, ...items];
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <ul className={`flex shrink-0 gap-3 pr-3 ${reverse ? "animate-marquee-rev" : "animate-marquee"} hover:[animation-play-state:paused]`}>
        {loop.map((c, i) => (
          <li key={`${c}-${i}`} aria-hidden={i >= items.length}>
            <Link
              href={`/commands?q=${encodeURIComponent(c)}`}
              tabIndex={i >= items.length ? -1 : undefined}
              className="glass inline-flex h-11 items-center rounded-full px-5 font-mono text-sm text-fg-2 transition hover:border-mint/50 hover:text-mint"
            >
              {c}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CommandMarquee() {
  return (
    <section aria-label="Contoh command populer" className="space-y-3 py-6">
      <Row items={ROW_A} />
      <Row items={ROW_B} reverse />
    </section>
  );
}
