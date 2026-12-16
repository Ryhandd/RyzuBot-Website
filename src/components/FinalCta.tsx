import Image from "next/image";
import avatar from "../../public/ryzubot.jpg";
import { SITE } from "@/lib/site";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

export function FinalCta() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-32">
      <Reveal className="relative overflow-hidden rounded-[2.5rem] border border-line px-6 py-20 text-center sm:px-12">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(600px_300px_at_50%_120%,rgb(46_230_166/0.4),transparent_70%),radial-gradient(500px_300px_at_10%_-20%,rgb(180_108_255/0.35),transparent_70%),radial-gradient(400px_260px_at_95%_0%,rgb(91_140_255/0.3),transparent_70%)] bg-white/[0.03]" />
        <Image src={avatar} alt="" width={88} height={88} className="mx-auto size-22 rounded-full ring-4 ring-white/10" />
        <h2 className="mx-auto mt-7 max-w-2xl font-display text-[clamp(2rem,5vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
          Siap bikin grup kamu <span className="text-aurora">lebih hidup?</span>
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-lg text-fg-2">Gratis, tanpa install aplikasi. Ketik .menu dan mulai.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a
            href={SITE.waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-13 items-center gap-2.5 rounded-full bg-fg px-8 font-semibold text-ink transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-10px_rgb(46_230_166/0.75)]"
          >
            <Icon name="chat" /> Chat di WhatsApp
          </a>
          <a
            href={SITE.botRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="glass inline-flex h-13 items-center gap-2 rounded-full px-7 font-semibold transition hover:bg-white/[0.08]"
          >
            <Icon name="code" /> Source code
          </a>
        </div>
      </Reveal>
    </section>
  );
}
