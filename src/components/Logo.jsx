import { Link } from "react-router-dom";

export default function Logo({ to = "/", className = "", showWordmark = true }) {
  return (
    <Link to={to} className={`group inline-flex items-center gap-2.5 ${className}`} aria-label="Novacoat home">
      <span className="relative inline-flex h-8 w-8 items-center justify-center border border-gold-400/60 bg-ink-900 transition group-hover:border-gold-400">
        <svg viewBox="0 0 32 32" className="h-4 w-4 text-gold-400" aria-hidden="true">
          <path
            d="M6 25 V8 L22 25 V8"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="square"
            fill="none"
          />
          <circle cx="25.5" cy="9" r="1.6" fill="currentColor" />
        </svg>
      </span>
      {showWordmark && (
        <span className="font-display text-[1.2rem] font-medium leading-none tracking-[0.16em] text-bone-100">
          NOVA<span className="text-gold-400">COAT</span>
        </span>
      )}
    </Link>
  );
}
