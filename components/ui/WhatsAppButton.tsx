import { waLink } from "@/lib/whatsapp";

type Props = {
  message?: string;
  label?: string;
  variant?: "signal" | "ghost-dark" | "ghost-light";
  size?: "md" | "lg";
  className?: string;
};

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.1-1.34A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.03.8.81-2.95-.2-.31a8.2 8.2 0 1 1 6.9 3.79Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.13-.16.24-.63.8-.78.96-.14.16-.29.18-.53.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.71-1.33.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.85 2.04 4.76 4.76 0 0 0 1 2.53 10.9 10.9 0 0 0 4.17 3.68c1.55.67 2.16.73 2.94.61.47-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

const variants = {
  signal: "bg-signal text-ink hover:bg-[#ffd43a]",
  "ghost-dark": "border border-paper/30 text-paper hover:border-signal hover:text-signal",
  "ghost-light": "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
};

export function WhatsAppButton({
  message,
  label = "Chamar no WhatsApp",
  variant = "signal",
  size = "md",
  className = "",
}: Props) {
  const pad = size === "lg" ? "px-7 py-5 text-base" : "px-5 py-3.5 text-[15px]";
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`sheen group inline-flex items-center gap-3 rounded-[var(--radius-sm)] font-semibold tracking-tight transition-[transform,background-color,border-color,color] duration-300 ease-[var(--ease-out-quart)] hover:-translate-y-0.5 ${pad} ${variants[variant]} ${className}`}
    >
      <WhatsAppIcon />
      <span>{label}</span>
      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </a>
  );
}
