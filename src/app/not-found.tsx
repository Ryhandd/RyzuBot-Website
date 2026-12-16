import Image from "next/image";
import Link from "next/link";
import avatar from "../../public/ryzubot.jpg";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-6 pb-10 pt-24 text-center">
      <Image src={avatar} alt="" width={96} height={96} className="size-24 rounded-full ring-4 ring-white/10" />
      <p className="mt-8 font-mono text-sm text-mint">&gt; .halaman 404</p>
      <h1 className="mt-3 font-display text-5xl font-semibold tracking-[-0.04em]">Command tidak dikenal.</h1>
      <p className="mt-4 text-lg text-fg-2">Halaman yang kamu cari tidak ada. Mungkin salah ketik, atau sudah dipindah.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="inline-flex h-12 items-center rounded-full bg-fg px-6 font-semibold text-ink">
          Kembali ke beranda
        </Link>
        <Link href="/commands" className="glass inline-flex h-12 items-center rounded-full px-6 font-semibold">
          Lihat daftar command
        </Link>
      </div>
    </div>
  );
}
