/**
 * Assinatura visual: a luz hexagonal de LED do box.
 * Desenhada em SVG para servir de herói, textura e divisor.
 */
type Props = { className?: string; cols?: number; rows?: number; glow?: boolean };

export function HexLight({ className = "", cols = 7, rows = 5, glow = true }: Props) {
  const r = 52; // raio do hexágono
  const w = Math.sqrt(3) * r;
  const h = 1.5 * r;
  const cells: string[] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const cx = col * w + (row % 2 ? w / 2 : 0) + w / 2;
      const cy = row * h + r;
      const pts = Array.from({ length: 6 }, (_, i) => {
        const a = (Math.PI / 180) * (60 * i - 30);
        return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
      }).join(" ");
      cells.push(pts);
    }
  }
  const vw = cols * w + w / 2;
  const vh = rows * h + r / 2;
  return (
    <svg
      viewBox={`0 0 ${vw.toFixed(0)} ${vh.toFixed(0)}`}
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <filter id="hexglow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="hexfade" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#fff8e1" />
          <stop offset="70%" stopColor="#f5e7b8" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#f5e7b8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g
        fill="none"
        stroke="url(#hexfade)"
        strokeWidth="3"
        strokeLinejoin="round"
        filter={glow ? "url(#hexglow)" : undefined}
        className={glow ? "hex-glow" : undefined}
      >
        {cells.map((p, i) => (
          <polygon key={i} points={p} />
        ))}
      </g>
    </svg>
  );
}
