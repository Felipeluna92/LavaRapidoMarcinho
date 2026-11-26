import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { principles } from "@/data/content";

export function Manifesto() {
  return (
    <section aria-labelledby="manifesto-title" className="py-[var(--space-section)]">
      <div className="wrap grid gap-14 md:grid-cols-12">
        <div className="md:col-span-3">
          <SectionLabel n="01">Manifesto</SectionLabel>
        </div>
        <div className="md:col-span-9">
          <Reveal>
            <h2 id="manifesto-title" className="text-[clamp(32px,5vw,68px)] font-medium leading-[1.02] tracking-[-0.03em]">
              Capricho não é uma etapa da lavagem.{" "}
              <span className="serif-accent text-[1.08em] text-muted">É a lavagem inteira</span> — da roda ao
              cheiro de dentro.
            </h2>
          </Reveal>

          <dl className="mt-16 grid gap-y-10 border-t border-ink/15 pt-10 sm:grid-cols-3 sm:gap-x-10">
            {principles.map((p, i) => (
              <Reveal key={p.k} delay={i * 0.08} className={i === 1 ? "sm:mt-10" : i === 2 ? "sm:mt-20" : ""}>
                <dt className="label text-ink">
                  <span className="text-muted">0{i + 1} / </span>
                  {p.k}
                </dt>
                <dd className="mt-3 max-w-[30ch] text-muted">{p.v}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
