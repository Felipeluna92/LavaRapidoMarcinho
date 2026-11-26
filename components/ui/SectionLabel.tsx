export function SectionLabel({ n, children, tone = "light" }: { n: string; children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <p className={`label flex items-center gap-3 ${tone === "dark" ? "text-fog" : "text-muted"}`}>
      <span className={tone === "dark" ? "text-signal" : "text-ink"}>{n}</span>
      <span aria-hidden="true" className="h-px w-8 bg-current opacity-50" />
      <span>{children}</span>
    </p>
  );
}
