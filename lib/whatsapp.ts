import { site } from "@/data/site";

export function waLink(message = "Oi Marcinho! Quero agendar um horário.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
