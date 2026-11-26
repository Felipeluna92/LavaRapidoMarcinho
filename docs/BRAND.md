# Marcinho Estética Automotiva — Direção de marca

> **Uma estética automotiva que parece o box de uma equipe de corrida, fotografado como revista de design.**
> O símbolo é a luz hexagonal de LED do teto do box: debaixo dela, qualquer defeito aparece.

## Estratégia
- **Público:** quem gosta do próprio carro em Piracicaba (Pompéia e região) — de hatch a camionete e moto.
- **Promessa:** capricho do começo ao fim. "Lavado é uma coisa. Caprichado é outra."
- **Personalidade:** caprichosa, premium sem ostentação, confiável. Nunca "concessionária".
- **CTA:** WhatsApp (14) 99862-6479 — todo botão abre mensagem já preenchida.
- **Prova:** 5,0 ★ em 16 avaliações no Google + fotos reais do box.

## Paleta
| Token | HEX | Uso |
|---|---|---|
| `ink` | `#0D0E0F` | fundos escuros, texto forte |
| `paper` | `#F1EEE6` | fundo principal claro |
| `paper-2` | `#E4DFD4` | seção de serviços |
| `signal` | `#F5C518` | amarelo de box: CTA, luz, destaque (vem da identidade atual) |
| `pista` | `#0E6A43` | verde de pista — só hover do WhatsApp |
| `muted` / `fog` | `#625E57` / `#A29E96` | legendas (claro / escuro) |

## Tipografia
- **Display:** Archivo expandido 800, caixa alta — robusta, mecânica.
- **Acento:** Instrument Serif itálico — só a palavra emocional ("*Caprichado*").
- **Corpo:** Inter Tight.
- **Utilitária:** JetBrains Mono — fichas, preços, numeração, rodapé-comprovante.

## Elementos de marca
- **HexLight** (`components/ui/HexLight.tsx`): grade hexagonal luminosa em SVG — teto do hero, reflexo na "lataria", fundo do CTA final, marcadores da linha do tempo.
- **Zebra de pista** (`.kerb`): divisor amarelo/preto acima do rodapé.
- **Rodapé-comprovante**: o site termina como um recibo de serviço.

## Sobre o Ayrton Senna
A identidade atual no Instagram usa nome, rosto, capacete e frases do Senna. **No site isso foi deixado de fora de propósito**: são marcas e imagem protegidas (licenciadas pelo Instituto Ayrton Senna), e uso comercial num site é risco jurídico. O espírito (corrida brasileira, amarelo/verde/preto, precisão de box) foi mantido sem usar a imagem dele. Fotos foram recortadas para não mostrar o mural.

## Fotografia
Fotos reais têm prioridade. Direção para novas fotos:
- Luz: o teto hexagonal refletido na pintura (o "momento assinatura").
- Ângulo baixo, 3/4 frontal; lente 35–50 mm; pintura escura sempre que possível.
- Sem placas legíveis (desfocar), sem o mural do Senna no quadro.
- Detalhes macro: espuma escorrendo, roda limpa, couro do banco, pincel no painel.

### Prompts para gerar imagens (se faltar foto)
1. **Hero alternativo** — "Low-angle macro of a glossy black car hood in a dark detailing studio, ceiling of hexagonal LED light tubes reflected sharply across the paint, water beads on the surface, deep blacks, warm white highlights, 50mm, shallow depth of field, negative space on the left, photorealistic, 16:9."
2. **Espuma** — "Thick white snow-foam sliding down the side of a dark graphite car, studio side light, droplets in focus, background falling to black, 85mm, 4:5, photorealistic."
3. **Detalhe interno** — "Detailing brush cleaning an air vent on a black leather dashboard, soft warm side light, macro 100mm, very shallow depth of field, 4:5, photorealistic."
4. **Roda** — "Freshly cleaned alloy wheel with glossy black tyre on yellow and black interlocking garage floor tiles, top-down 3/4 view, crisp daylight, 1:1, photorealistic."
5. **Objeto isolado** — "Folded grey microfibre towel, isolated on transparent background, soft studio light, product shot, PNG."

Nunca pedir à IA: logo, texto, botões ou interface.

## Pendências para confirmar com o Marcinho
- [ ] Número: Google diz **2115**, Instagram diz **2113**. O site usa 2115.
- [ ] Horário completo de funcionamento (só sabemos que abre 08:00).
- [ ] O que entra em "Lavagem completa" vs "Ducha" (`data/services.ts`).
- [ ] Preço de moto (hoje "sob consulta").
- [ ] Nome final: "Marcinho Estética Automotiva" (site) vs "Marcinho Lava Jato" (Google/Instagram).
- [ ] Foto do Marcinho para uma seção "Quem faz".
- [x] Galeria usa só as 5 fotos originais enviadas (Pulse, T-Cross, CrossFox, Montana, Fox).
