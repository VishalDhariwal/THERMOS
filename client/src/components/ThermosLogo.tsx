// Editorial Earth Observation — the mark is a visible instrument identifier, never a decorative micro-icon.
import { Link } from "wouter";
import { MagneticText } from "./MagneticProximity";

interface ThermosLogoProps {
  compact?: boolean;
  inverted?: boolean;
  className?: string;
  showFullImage?: boolean;
}

export function ThermosLogo({
  compact = false,
  inverted = true,
  className = "",
  showFullImage = false,
}: ThermosLogoProps) {
  if (showFullImage) {
    return (
      <Link
        href="/"
        className={`thermos-logo ${inverted ? "thermos-logo--inverted" : ""} ${className}`}
        aria-label="SANKET home"
      >
        <img
          src="/sanket-logo-horizontal.png"
          alt="SANKET Logo"
          className="thermos-logo__full"
        />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className={`thermos-logo ${inverted ? "thermos-logo--inverted" : ""} ${className}`}
      aria-label="SANKET home"
    >
      <span className="thermos-logo__mark" aria-hidden="true">
        <img
          src="/sanket-logo-mark.png"
          alt="SANKET Emblem"
          width={34}
          height={34}
        />
      </span>
      {!compact && (
        <span className="thermos-logo__word">
          <MagneticText>SANKET</MagneticText>
        </span>
      )}
    </Link>
  );
}

