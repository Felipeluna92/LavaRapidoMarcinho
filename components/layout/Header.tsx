"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppButton";
import { waLink } from "@/lib/whatsapp";

const nav = [
  { href: "#servicos", label: "Serviços" },
  { href: "#processo", label: "Como é" },
  { href: "#box", label: "O box" },
  { href: "#onde", label: "Onde" },
];

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-2 ${className}`}>
      <span className="display text-[22px] leading-none tracking-[-0.04em]">Marcinho</span>
      <span className="label hidden text-[10px] opacity-70 sm:inline">estética automotiva</span>
    </span>
  );
}

export function Header() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-paper transition-[background-color,backdrop-filter,border-color] duration-500 ${
        solid ? "border-b border-ink-3 bg-ink/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-6 md:h-20">
        <a href="#" aria-label="Marcinho Estética Automotiva — início" className="shrink-0">
          <Wordmark />
        </a>
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex gap-8 text-[15px] text-paper/80">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="link-u hover:text-paper">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="sheen inline-flex items-center gap-2 rounded-[var(--radius-sm)] bg-signal px-4 py-2.5 text-[14px] font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>Agendar</span>
        </a>
      </div>
    </header>
  );
}
