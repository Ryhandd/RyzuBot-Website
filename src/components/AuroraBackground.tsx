/** Latar aurora bergerak + grid halus. Murni CSS, tidak membebani JS. */
export function AuroraBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-x-[-10%] top-[-25%] h-[95vh] opacity-60 blur-[90px]">
        <span className="absolute left-[2%] top-0 size-[46vw] animate-drift rounded-full bg-mint/70" />
        <span className="absolute left-[38%] top-[-12%] size-[40vw] animate-drift rounded-full bg-azure/80 [animation-delay:-7s]" />
        <span className="absolute left-[66%] top-[8%] size-[34vw] animate-drift rounded-full bg-violet/75 [animation-delay:-14s]" />
      </div>
      <div
        className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(rgb(255_255_255/0.08)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.08)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_20%,transparent_75%)]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,var(--color-ink)_72%)]" />
    </div>
  );
}
