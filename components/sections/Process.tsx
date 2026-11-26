"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { process } from "@/data/content";

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const fill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="processo" aria-labelledby="processo-title" className="grain relative overflow-hidden bg-ink py-[var(--space-section)] text-paper">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <SectionLabel n="03" tone="dark">Uma volta no box</SectionLabel>
            <Reveal>
              <h2 id="processo-title" className="display mt-8 text-[clamp(40px,6vw,92px)]">
                Quatro voltas.
                <br />
                <span className="serif-accent text-signal">Nenhum atalho.</span>
              </h2>
            </Reveal>
          </div>
          <p className="max-w-[40ch] text-fog md:col-span-4 md:col-start-9">
            O que acontece com o seu carro entre a mensagem e a entrega. Sempre na mesma ordem, sempre com o mesmo cuidado.
          </p>
        </div>

        <div ref={ref} className="relative mt-20 md:mt-28">
          {/* trilho */}
          <div className="absolute left-[11px] top-0 h-full w-px bg-ink-3 md:left-0 md:top-[11px] md:h-px md:w-full" aria-hidden="true">
            <motion.div
              style={reduce ? undefined : { scaleY: fill, scaleX: fill }}
              className="h-full w-full origin-top bg-signal md:origin-left"
            />
          </div>

          <ol className="grid gap-14 md:grid-cols-4 md:gap-8">
            {process.map((s, i) => (
              <Reveal as="li" key={s.lap} delay={i * 0.1} className="relative pl-12 md:pl-0 md:pt-14">
                <span aria-hidden="true" className="absolute left-0 top-0 flex h-[23px] w-[23px] items-center justify-center">
                  <svg viewBox="0 0 20 22" className="h-[22px] w-[20px]">
                    <polygon points="10,1 19,6 19,16 10,21 1,16 1,6" className="fill-ink stroke-signal" strokeWidth="1.5" />
                  </svg>
                </span>
                <p className="label text-signal">Volta {s.lap}</p>
                <h3 className="mt-3 text-[26px] font-semibold tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-3 max-w-[30ch] text-fog">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
