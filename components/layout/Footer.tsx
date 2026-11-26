import { site } from "@/data/site";
import { waLink } from "@/lib/whatsapp";

/* Rodapé em forma de comprovante de serviço. */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink pb-28 text-paper md:pb-10">
      <div className="kerb" aria-hidden="true" />
      <div className="wrap pt-14">
        <div className="mx-auto max-w-[560px] border border-dashed border-ink-3 p-6 font-[family-name:var(--font-mono)] text-[13px] leading-relaxed text-fog md:p-8">
          <p className="flex justify-between text-paper">
            <span>MARCINHO · ESTÉTICA AUTOMOTIVA</span>
            <span>Nº {year}</span>
          </p>
          <p className="mt-1">{site.address.street} · {site.address.district}</p>
          <p>{site.address.city}/{site.address.state} · {site.address.zip}</p>
          <div className="my-5 border-t border-dashed border-ink-3" />
          <p className="flex justify-between"><span>Serviço</span><span>Capricho</span></p>
          <p className="flex justify-between"><span>Atenção aos detalhes</span><span>Incluso</span></p>
          <p className="flex justify-between"><span>Avaliação Google</span><span className="text-signal">{site.rating.score} ★</span></p>
          <div className="my-5 border-t border-dashed border-ink-3" />
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-paper">
            <li><a className="link-u" href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp {site.phoneDisplay}</a></li>
            <li><a className="link-u" href={`https://www.instagram.com/${site.instagram}/`} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a className="link-u" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">Como chegar</a></li>
          </ul>
          <p className="mt-6 text-center tracking-[0.3em]">OBRIGADO · VOLTE SEMPRE</p>
        </div>
        <p className="label mt-10 text-center text-[11px] text-fog/70">© {year} {site.fullName}</p>
      </div>
    </footer>
  );
}
