import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { reviews } from "@/data/content";
import { site } from "@/data/site";

export function Proof() {
  return (
    <section aria-labelledby="prova-title" className="relative overflow-hidden bg-signal py-[var(--space-section)] text-ink">
      <div className="wrap grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <SectionLabel n="05">Quem já passou pelo box</SectionLabel>
          <h2 id="prova-title" className="sr-only">Avaliações de clientes</h2>
          <p className="display mt-10 text-[clamp(120px,20vw,280px)] leading-[0.8] tracking-[-0.06em]" aria-hidden="true">
            {site.rating.score}
          </p>
          <p className="mt-6 text-[17px] font-medium">
            Nota {site.rating.score} de 5 em {site.rating.count} avaliações no Google.{" "}
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-u font-semibold">
              Ler todas →
            </a>
          </p>
        </div>

        <div className="flex flex-col gap-14 md:col-span-6 md:col-start-7 md:justify-center">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={i * 0.12} className={i % 2 ? "md:pl-16" : ""}>
              <figure>
                <blockquote className="serif-accent text-[clamp(30px,3.6vw,50px)] leading-[1.05]">“{r.quote}”</blockquote>
                <figcaption className="label mt-5 flex items-center gap-3">
                  <span aria-hidden="true">★★★★★</span>
                  <span>Cliente no Google · fala sobre {r.tag.toLowerCase()}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
