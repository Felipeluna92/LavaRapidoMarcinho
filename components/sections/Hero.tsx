"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { HexLight } from "@/components/ui/HexLight";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { site } from "@/data/site";

const ease = [0.25, 1, 0.5, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const ceilingY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);
  const hoodY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);

  const line = (d: number) => ({
    initial: reduce ? false : { y: "105%" },
    animate: { y: "0%" },
    transition: { duration: 1, delay: d, ease },
  });

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper"
    >
      {/* Teto: a luz hexagonal do box, vista em perspectiva */}
      <motion.div
        style={{ y: ceilingY }}
        className="pointer-events-none absolute inset-x-[-20%] top-[-4%] h-[64%] [perspective:900px] md:inset-x-[-5%]"
      >
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25, delay: 0.25, ease: "linear" }}
          className="h-full w-full origin-top [transform:rotateX(58deg)]"
        >
          <HexLight className="h-full w-full [mask-image:linear-gradient(to_bottom,black_0%,black_45%,transparent_92%)]" cols={11} rows={7} />
        </motion.div>
      </motion.div>

      {/* Lataria: o reflexo da luz numa pintura escura */}
      <motion.div
        style={{ y: hoodY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-30%] bottom-[-38%] h-[78%] overflow-hidden rounded-[50%] md:inset-x-[-12%]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,#2a2d31_0%,#141618_45%,#0d0e0f_75%)]" />
        <div className="absolute inset-x-0 top-0 h-[55%] scale-y-[-1] opacity-[0.22] blur-[3px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]">
          <HexLight className="h-full w-full" cols={11} rows={4} glow={false} />
        </div>
        <div className="sweep absolute inset-y-0 left-0 w-[18%] bg-[linear-gradient(90deg,transparent,rgba(255,248,225,0.10),transparent)]" />
      </motion.div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/90 to-transparent" />
      <div className="h-16 md:h-20" />

      <div className="wrap relative z-10 mt-auto grid gap-10 pb-10 pt-[26vh] md:grid-cols-12 md:items-end md:pb-14 md:pt-[22vh]">
        <h1 id="hero-title" className="display md:col-span-9">
          <span className="-mt-[0.16em] block overflow-hidden pt-[0.16em] pb-[0.06em]">
            <motion.span {...line(0.5)} className="block text-[clamp(38px,6.6vw,104px)]">
              Lavado é
            </motion.span>
          </span>
          <span className="-mt-[0.16em] block overflow-hidden pt-[0.16em] pb-[0.06em]">
            <motion.span {...line(0.6)} className="block text-[clamp(38px,6.6vw,104px)]">
              uma coisa.
            </motion.span>
          </span>
          <span className="-mt-[0.16em] block overflow-hidden pt-[0.16em] pb-[0.12em] md:pl-[12%]">
            <motion.span {...line(0.75)} className="block text-[clamp(54px,9.4vw,148px)] leading-[0.85]">
              <span className="serif-accent text-signal">Caprichado</span>
            </motion.span>
          </span>
          <span className="-mt-[0.16em] block overflow-hidden pt-[0.16em] md:pl-[12%]">
            <motion.span {...line(0.85)} className="block text-[clamp(38px,6.6vw,104px)]">
              é outra.
            </motion.span>
          </span>
        </h1>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease }}
          className="flex flex-col gap-6 md:col-span-3 md:pb-3"
        >
          <p className="max-w-[34ch] text-[17px] leading-relaxed text-paper/80">
            Estética automotiva em Piracicaba. Carro, SUV, camionete e moto — tratados detalhe por detalhe, debaixo da luz.
          </p>
          <WhatsAppButton size="lg" className="w-full justify-between md:w-auto" />
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="label flex items-center gap-3 text-fog transition-colors hover:text-paper"
          >
            <span className="text-signal" aria-hidden="true">★★★★★</span>
            <span>
              {site.rating.score} · {site.rating.count} avaliações no Google
            </span>
          </a>
        </motion.div>
      </div>

      <div className="relative z-10 border-t border-ink-3">
        <div className="wrap label flex justify-between gap-6 overflow-hidden py-4 text-fog">
          <span>Box 2115</span>
          <span className="hidden sm:inline">Pompéia · Piracicaba/SP</span>
          <span className="hidden md:inline">Carros · SUVs · Camionetes · Motos</span>
          <span className="text-signal">Com hora marcada</span>
        </div>
      </div>
    </section>
  );
}
