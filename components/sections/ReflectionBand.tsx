"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/* Faixa editorial em tela cheia: o reflexo no capô como prova de qualidade. */
export function ReflectionBand() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"]);

  return (
    <section ref={ref} aria-label="Reflexo da pintura" className="relative isolate h-[62vh] min-h-[380px] overflow-hidden bg-ink md:h-[78vh]">
      <motion.div style={{ y }} className="absolute inset-[-10%_0]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/editorial/reflexo.jpg"
          alt="Capô preto recém-lavado refletindo a parede de blocos do box como um espelho"
          loading="lazy"
          className="h-full w-full object-cover object-[50%_40%]"
        />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(13,14,15,0.85),rgba(13,14,15,0.1)_55%)]" aria-hidden="true" />
      <div className="wrap relative flex h-full flex-col justify-end pb-10 md:pb-14">
        <p className="display max-w-[16ch] text-[clamp(34px,5.4vw,80px)] text-paper">
          Dá pra ler <span className="serif-accent text-signal">a parede</span> no capô.
        </p>
        <p className="label mt-5 text-fog">Fiat Pulse · saída do box · sem filtro</p>
      </div>
    </section>
  );
}
