import { HexLight } from "@/components/ui/HexLight";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function FinalCTA() {
  return (
    <section aria-labelledby="cta-title" className="grain relative isolate overflow-hidden bg-ink py-[clamp(96px,14vw,200px)] text-paper">
      <div className="pointer-events-none absolute -right-[20%] top-1/2 -z-10 h-[140%] w-[90%] -translate-y-1/2 opacity-40 md:-right-[8%] md:w-[60%]" aria-hidden="true">
        <HexLight className="h-full w-full [mask-image:linear-gradient(to_right,transparent,black_45%)]" cols={6} rows={7} />
      </div>
      <div className="wrap">
        <Reveal>
          <h2 id="cta-title" className="display text-[clamp(48px,10vw,150px)]">
            Traz que
            <br />a gente
            <br />
            <span className="serif-accent text-signal">capricha.</span>
          </h2>
        </Reveal>
        <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center">
          <WhatsAppButton size="lg" label="Agendar pelo WhatsApp" />
          <p className="label text-fog">Resposta rápida · horário marcado · sem fila</p>
        </div>
      </div>
    </section>
  );
}
