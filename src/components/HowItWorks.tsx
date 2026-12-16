import { SITE } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const STEPS = [
  { n: "01", t: "Buka chat bot", d: `Klik tombol Chat di WhatsApp, atau simpan nomor ${SITE.waNumberDisplay} lalu masukkan ke grup kamu.` },
  { n: "02", t: "Ketik .menu", d: "Bot membalas dengan menu dan tombol pilihan kategori. Prefix apa saja boleh." },
  { n: "03", t: "Pakai fiturnya", d: "Kirim link, reply gambar, atau tanya apa saja. Fitur RPG cukup daftar dulu dengan .daftar <nama>." },
];

export function HowItWorks() {
  return (
    <section id="cara" className="mx-auto max-w-6xl scroll-mt-28 px-6 pt-32">
      <SectionHeading eyebrow="Cara pakai" title={<>Mulai dalam <span className="text-aurora">hitungan detik.</span></>}>
        Tidak perlu install aplikasi. Semua lewat WhatsApp yang sudah kamu pakai setiap hari.
      </SectionHeading>
      <div className="relative mt-14">
      <div aria-hidden="true" className="absolute left-[16%] right-[16%] top-12 hidden h-px bg-[linear-gradient(90deg,transparent,var(--color-mint),var(--color-azure),var(--color-violet),transparent)] opacity-50 md:block" />
      <ol className="relative grid gap-4 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <Reveal as="li" key={s.n} delay={i * 100} className="glass relative rounded-3xl p-7">
            <span className="relative grid size-12 place-items-center rounded-2xl bg-ink font-display font-semibold text-mint ring-1 ring-mint/40">{s.n}</span>
            <h3 className="mt-6 font-display text-xl font-semibold">{s.t}</h3>
            <p className="mt-2 leading-relaxed text-fg-2">{s.d}</p>
          </Reveal>
        ))}
      </ol>
      </div>
    </section>
  );
}
