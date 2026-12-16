import { SITE } from "@/lib/site";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export const FAQ = [
  {
    q: "Apakah RyzuBot gratis?",
    a: "Ya. Semua fitur umum bisa dipakai gratis tanpa batas limit. Yang dikunci hanya fitur admin grup (khusus admin) dan fitur owner.",
  },
  {
    q: "Perlu daftar dulu?",
    a: "Tidak untuk fitur umum seperti downloader, sticker, AI, dan game. Khusus fitur RPG dan ekonomi, daftar dulu dengan .daftar <nama>.",
  },
  {
    q: "Bisa dimasukkan ke grup?",
    a: "Bisa. Tambahkan nomor bot ke grup. Untuk fitur admin seperti kick, add, dan hidetag, bot juga harus dijadikan admin grup.",
  },
  {
    q: "Prefix apa yang dipakai?",
    a: `Bot menerima ${SITE.prefixes.join(" ")} di depan command. Jadi .menu, !menu, dan /menu hasilnya sama.`,
  },
  {
    q: "Bot tidak membalas, kenapa?",
    a: "Pastikan command diawali prefix. Kalau tetap tidak dibalas, bot mungkin sedang restart atau maintenance. Coba lagi beberapa menit kemudian. Downloader tertentu juga bisa gagal kalau layanan pihak ketiganya sedang bermasalah.",
  },
  {
    q: "Bagaimana cara menghubungi owner?",
    a: "Ketik .owner ke bot untuk mendapatkan kartu kontak owner, atau laporkan bug dan saran lewat halaman Issues di GitHub.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-28 px-6 pt-32">
      <SectionHeading eyebrow="FAQ" title="Pertanyaan yang sering muncul" />
      <div className="mt-12 space-y-3">
        {FAQ.map((f, i) => (
          <Reveal key={f.q} delay={i * 50}>
            <details className="glass group rounded-2xl px-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {f.q}
                <Icon name="plus" className="size-5 shrink-0 text-fg-2 transition-transform duration-300 group-open:rotate-45 group-open:text-mint" />
              </summary>
              <p className="pb-6 leading-relaxed text-fg-2">{f.a}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
