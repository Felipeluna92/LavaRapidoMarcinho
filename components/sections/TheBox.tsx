import { ClipReveal, Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { gallery } from "@/data/content";

/* Colagem editorial: posições definidas à mão, não um grid de cards iguais. */
const placement = [
  "col-span-12 md:col-span-5 md:row-span-2 aspect-[3/4] md:aspect-auto md:h-full",
  "col-span-12 md:col-span-7 aspect-[3/2]",
  "col-span-7 md:col-span-4 aspect-[4/3]",
  "col-span-5 md:col-span-3 aspect-[4/5] md:aspect-auto md:h-full",
  "col-span-12 md:col-span-8 md:col-start-3 aspect-[16/8] md:mt-10",
];

function Shot({ src, alt, caption, n, className }: { src: string; alt: string; caption: string; n: number; className: string }) {
  return (
    <figure className={`group relative overflow-hidden bg-ink ${className}`}>
      <ClipReveal className="h-full w-full" delay={(n % 3) * 0.08}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-[var(--ease-out-quart)] group-hover:scale-[1.04]"
        />
      </ClipReveal>
      <figcaption className="label absolute bottom-0 left-0 bg-ink px-3 py-2 text-[11px] text-paper">
        {String(n).padStart(2, "0")} — {caption}
      </figcaption>
    </figure>
  );
}

export function TheBox() {
  return (
    <section id="box" aria-labelledby="box-title" className="py-[var(--space-section)]">
      <div className="wrap">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionLabel n="04">O box</SectionLabel>
            <Reveal>
              <h2 id="box-title" className="display mt-8 text-[clamp(40px,5.6vw,84px)]">
                A luz
                <br />
                não mente.
              </h2>
            </Reveal>
          </div>
          <Reveal className="md:col-span-5 md:col-start-8 md:pt-16" delay={0.1}>
            <p className="text-[19px] leading-relaxed">
              O teto do box é coberto de luz hexagonal. Não é enfeite: é ferramenta. Debaixo dela, qualquer marca, mancha
              ou resto de sujeira aparece.{" "}
              <span className="serif-accent text-[1.15em]">Se aparece, a gente resolve antes de entregar.</span>
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-12 gap-3 md:mt-24 md:gap-4">
          {gallery.map((g, i) => (
            <Shot key={g.src} {...g} n={i + 1} className={placement[i]} />
          ))}
        </div>
      </div>

    </section>
  );
}
