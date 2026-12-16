import { SITE } from "@/lib/site";
import { CountUp } from "./CountUp";
import { Reveal } from "./Reveal";

const STATS = [
  { value: SITE.commandCount, suffix: "", label: "command siap pakai" },
  { value: SITE.categoryCount, suffix: "", label: "kategori fitur" },
  { value: 7, suffix: "", label: "platform downloader" },
  { value: 24, suffix: "/7", label: "online di server" },
];

export function Stats() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-16">
      <Reveal className="glass grid grid-cols-2 overflow-hidden rounded-3xl md:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className={`p-7 sm:p-8 ${i % 2 === 0 ? "border-r border-line" : ""} ${i < 2 ? "border-b border-line md:border-b-0" : ""} md:border-r md:last:border-r-0`}
          >
            <div className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              <CountUp to={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-2 text-sm text-fg-2">{s.label}</div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
