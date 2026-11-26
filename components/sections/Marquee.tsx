const words = ["Lavagem completa", "Ducha", "Lavagem de motor", "Motos", "SUVs", "Camionetes", "Capricho em cada detalhe"];

export function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="relative z-10 -mt-px overflow-hidden bg-signal text-ink" aria-hidden="true">
      <div className="marquee-track flex w-max items-center gap-10 py-4">
        {row.concat(row).map((w, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="display text-[22px] tracking-[-0.02em] md:text-[28px]">{w}</span>
            <svg viewBox="0 0 20 22" className="h-4 w-4 fill-ink"><polygon points="10,0 20,5.5 20,16.5 10,22 0,16.5 0,5.5" /></svg>
          </span>
        ))}
      </div>
    </div>
  );
}
