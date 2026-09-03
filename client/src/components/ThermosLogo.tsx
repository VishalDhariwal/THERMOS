// Editorial Earth Observation — the mark is a visible instrument identifier, never a decorative micro-icon.
import { Link } from "wouter";

interface ThermosLogoProps {
  compact?: boolean;
  inverted?: boolean;
  className?: string;
}

export function ThermosLogo({ compact = false, inverted = false, className = "" }: ThermosLogoProps) {
  return (
    <Link href="/" className={`thermos-logo ${inverted ? "thermos-logo--inverted" : ""} ${className}`} aria-label="THERMOS home">
      <span className="thermos-logo__mark" aria-hidden="true">
        <svg width="29" height="29" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="logoPinGrad" x1="16" y1="1" x2="16" y2="31" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1F5747" />
              <stop offset="1" stopColor="#0E2B22" />
            </linearGradient>
            <radialGradient id="logoCoreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFBD84" />
              <stop offset="50%" stopColor="#E5672A" />
              <stop offset="100%" stopColor="#A32621" />
            </radialGradient>
          </defs>
          <path d="M16 1.5C9.8 1.5 4.8 6.5 4.8 12.8C4.8 20.4 14.3 29.5 15.3 30.4C15.7 30.8 16.3 30.8 16.7 30.4C17.7 29.5 27.2 20.4 27.2 12.8C27.2 6.5 22.2 1.5 16 1.5Z" fill="url(#logoPinGrad)" stroke="#2E7A63" strokeWidth="1.5" />
          <circle cx="16" cy="12.5" r="5.8" fill="#0B241C" stroke="#266551" strokeWidth="1" />
          <circle cx="16" cy="12.5" r="3.8" fill="url(#logoCoreGlow)" />
          <circle cx="16" cy="12.5" r="1.8" fill="#FFE0C2" />
        </svg>
      </span>
      {!compact && <span className="thermos-logo__word">THERMOS</span>}
    </Link>
  );
}

