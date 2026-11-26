import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/data/site";

export function Location() {
  const rows = [
    { k: "Endereço", v: `${site.address.street} — ${site.address.district}`, sub: `${site.address.city}/${site.address.state} · CEP ${site.address.zip}` },
    { k: "Horário", v: site.hours, sub: "Combine pelo WhatsApp antes de vir" },
    { k: "Telefone", v: site.phoneDisplay, sub: "Ligação ou WhatsApp", href: `tel:+55${site.whatsapp.slice(2)}` },
    { k: "Instagram", v: `@${site.instagram}`, sub: "Fotos dos carros entregues", href: `https://www.instagram.com/${site.instagram}/` },
  ];

  return (
    <section id="onde" aria-labelledby="onde-title" className="py-[var(--space-section)]">
      <div className="wrap grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <SectionLabel n="06">Onde fica</SectionLabel>
          <Reveal>
            <h2 id="onde-title" className="display mt-8 text-[clamp(40px,5.6vw,84px)]">
              Pompéia,
              <br />
              <span className="serif-accent text-muted">Piracicaba.</span>
            </h2>
          </Reveal>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex items-center gap-3 border-b-2 border-ink pb-1 text-[17px] font-semibold"
          >
            Abrir rota no Google Maps
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
          </a>
        </div>

        <dl className="md:col-span-6 md:col-start-7">
          {rows.map((r, i) => (
            <Reveal key={r.k} delay={i * 0.06} className="grid grid-cols-[110px_1fr] gap-4 border-t border-ink/15 py-6 last:border-b">
              <dt className="label pt-1 text-muted">{r.k}</dt>
              <dd>
                {r.href ? (
                  <a href={r.href} target={r.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="link-u text-[19px] font-medium">
                    {r.v}
                  </a>
                ) : (
                  <span className="text-[19px] font-medium">{r.v}</span>
                )}
                <span className="mt-1 block text-[15px] text-muted">{r.sub}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
