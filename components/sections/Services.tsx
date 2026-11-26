"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { WhatsAppIcon } from "@/components/ui/WhatsAppButton";
import { brl, extras, packages, vehicles } from "@/data/services";
import { waLink } from "@/lib/whatsapp";

type Pkg = keyof typeof packages;

export function Services() {
  const [pkg, setPkg] = useState<Pkg>("lavagem");
  const reduce = useReducedMotion();

  return (
    <section id="servicos" aria-labelledby="servicos-title" className="bg-paper-2 py-[var(--space-section)]">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionLabel n="02">Serviços & preços</SectionLabel>
            <Reveal>
              <h2 id="servicos-title" className="display mt-8 text-[clamp(40px,5.4vw,76px)]">
                Preço
                <br />
                na mesa.
                <br />
                <span className="serif-accent text-[1.1em] text-muted">Sem surpresa.</span>
              </h2>
            </Reveal>
            <p className="mt-6 max-w-[36ch] text-muted">
              Escolha o tipo de serviço, toque no seu carro e a mensagem já sai pronta no WhatsApp.
            </p>

            <div role="radiogroup" aria-label="Tipo de serviço" className="mt-10 inline-flex rounded-[var(--radius-pill)] border border-ink/20 p-1">
              {(Object.keys(packages) as Pkg[]).map((k) => (
                <button
                  key={k}
                  role="radio"
                  aria-checked={pkg === k}
                  onClick={() => setPkg(k)}
                  className={`relative rounded-[var(--radius-pill)] px-5 py-2.5 text-[15px] font-semibold transition-colors ${
                    pkg === k ? "text-paper" : "text-ink/70 hover:text-ink"
                  }`}
                >
                  {pkg === k && (
                    <motion.span
                      layoutId="pkg-pill"
                      className="absolute inset-0 -z-0 rounded-[var(--radius-pill)] bg-ink"
                      transition={{ type: "spring", stiffness: 420, damping: 38 }}
                    />
                  )}
                  <span className="relative">{packages[k].label}</span>
                </button>
              ))}
            </div>
            <p aria-live="polite" className="mt-4 max-w-[36ch] text-[15px] text-muted">
              {packages[pkg].desc}
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ul className="border-t border-ink">
            {vehicles.map((v, i) => {
              const price = v[pkg];
              const msg = `Oi Marcinho! Quero agendar ${packages[pkg].label.toLowerCase()} para ${v.name} (${brl(price)}).`;
              return (
                <Reveal as="li" key={v.id} delay={i * 0.06} className="border-b border-ink/20">
                  <a
                    href={waLink(msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Agendar ${packages[pkg].label} para ${v.name} por ${brl(price)} no WhatsApp`}
                    className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 py-7 transition-colors md:gap-x-10 md:py-9"
                  >
                    <span className="label self-start pt-2 text-muted">{v.code}</span>
                    <span>
                      <span className="display block text-[clamp(26px,3.6vw,48px)] tracking-[-0.03em] transition-transform duration-500 ease-[var(--ease-out-quart)] group-hover:translate-x-2">
                        {v.name}
                      </span>
                      <span className="mt-1 block text-[14px] text-muted">{v.note}</span>
                    </span>
                    <span className="flex items-center gap-4">
                      <span className="relative block h-[1.1em] min-w-[3.6ch] overflow-hidden text-right font-[family-name:var(--font-mono)] text-[clamp(22px,2.6vw,34px)] font-medium tabular-nums">
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span
                            key={price}
                            initial={reduce ? false : { y: "100%" }}
                            animate={{ y: "0%" }}
                            exit={reduce ? undefined : { y: "-100%" }}
                            transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
                            className="block leading-[1.1]"
                          >
                            <span className="text-[0.55em] text-muted">R$</span>
                            {price}
                          </motion.span>
                        </AnimatePresence>
                      </span>
                      <span className="hidden h-11 w-11 items-center justify-center rounded-full border border-ink/25 transition-[background-color,border-color,color] duration-300 group-hover:border-pista group-hover:bg-pista group-hover:text-paper sm:flex">
                        <WhatsAppIcon className="h-4 w-4" />
                      </span>
                    </span>
                  </a>
                </Reveal>
              );
            })}
          </ul>

          <div className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-sm)] bg-ink-3 sm:grid-cols-2">
            {extras.map((e) => (
              <a
                key={e.id}
                href={waLink(`Oi Marcinho! Quero saber sobre ${e.name.toLowerCase()}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-10 bg-ink p-7 text-paper transition-colors hover:bg-ink-2 md:p-9"
              >
                <span className="label text-fog">
                  {e.code} · Extra
                </span>
                <span>
                  <span className="display block text-[28px] tracking-[-0.03em] md:text-[34px]">{e.name}</span>
                  <span className="mt-2 block max-w-[32ch] text-[15px] text-fog">{e.note}</span>
                </span>
                <span className="flex items-end justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-[28px] text-signal">
                    {e.price ? brl(e.price) : "Sob consulta"}
                  </span>
                  <span aria-hidden="true" className="text-xl transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
