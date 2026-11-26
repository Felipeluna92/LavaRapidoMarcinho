"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppButton";
import { waLink } from "@/lib/whatsapp";

/* Barra fixa no celular: o WhatsApp sempre a um toque. */
export function StickyCTA() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.7);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          exit={{ y: "110%" }}
          transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-ink-3 bg-ink/95 p-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur md:hidden"
        >
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-[var(--radius-sm)] bg-signal px-5 py-4 font-semibold text-ink"
          >
            <span className="flex items-center gap-3">
              <WhatsAppIcon />
              Agendar no WhatsApp
            </span>
            <span className="label whitespace-nowrap text-[11px]">a partir de R$ 50</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
