import Image from "next/image";
import Link from "next/link";
import avatar from "../../public/ryzubot.jpg";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3 font-display text-lg font-semibold">
            <Image src={avatar} alt="" width={40} height={40} className="size-10 rounded-full" />
            {SITE.name}
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-fg-2">
            Bot WhatsApp serba bisa: downloader, sticker, AI, game, RPG, dan alat admin grup.
          </p>
          <p className="mt-4 text-sm text-fg-3">WhatsApp: {SITE.waNumberDisplay}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-fg">Jelajahi</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-fg-2">
            <li><Link className="hover:text-fg" href="/#fitur">Fitur</Link></li>
            <li><Link className="hover:text-fg" href="/commands">Daftar command</Link></li>
            <li><Link className="hover:text-fg" href="/#cara">Cara pakai</Link></li>
            <li><Link className="hover:text-fg" href="/#faq">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-fg">Proyek</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-fg-2">
            <li><a className="hover:text-fg" href={SITE.waLink} target="_blank" rel="noopener noreferrer">Chat bot</a></li>
            <li><a className="hover:text-fg" href={SITE.botRepo} target="_blank" rel="noopener noreferrer">Source code (GitHub)</a></li>
            <li><a className="hover:text-fg" href={`${SITE.botRepo}/issues`} target="_blank" rel="noopener noreferrer">Lapor bug / saran</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-6 py-6 text-xs text-fg-3">
          <span>© {new Date().getFullYear()} {SITE.name} · dibuat oleh {SITE.owner} · Lisensi MIT</span>
          <span>v{SITE.version} · Node.js · Baileys · MongoDB</span>
        </div>
      </div>
    </footer>
  );
}
