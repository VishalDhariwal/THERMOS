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
        <img src="/manus-storage/thermos-mark_654d8311.png" alt="" />
      </span>
      {!compact && <span className="thermos-logo__word">THERMOS</span>}
    </Link>
  );
}
