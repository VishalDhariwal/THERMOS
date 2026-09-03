// Editorial Earth Observation — thin instrument header; navigation maps dynamically to current presentation slides and pages.
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "wouter";
import { MagneticText } from "./MagneticProximity";
import { ThermosLogo } from "./ThermosLogo";

export interface NavItem {
  label: string;
  sceneIndex?: number;
  href?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Problem Statement", sceneIndex: 1, href: "/?scene=1" },
  { label: "The Gap", sceneIndex: 2, href: "/?scene=2" },
  { label: "Solution", sceneIndex: 3, href: "/?scene=3" },
  { label: "Approach", sceneIndex: 5, href: "/?scene=5" },
  { label: "Capabilities", sceneIndex: 6, href: "/?scene=6" },
  { label: "About", sceneIndex: 8, href: "/?scene=8" },
];

interface NavbarProps {
  light?: boolean;
  currentScene?: number;
  onSelectScene?: (sceneIndex: number) => void;
  onLaunch?: () => void;
}

export function Navbar({
  light = false,
  currentScene,
  onSelectScene,
  onLaunch,
}: NavbarProps) {
  const [location, navigate] = useLocation();
  const [open, setOpen] = useState(false);
  const dashboard = location === "/intelligence";
  const isHome = location === "/";
  const close = () => setOpen(false);

  const handleClickItem = (item: NavItem) => {
    close();
    if (isHome && item.sceneIndex !== undefined && onSelectScene) {
      onSelectScene(item.sceneIndex);
    } else if (item.href) {
      navigate(item.href);
    }
  };

  const isItemActive = (item: NavItem): boolean => {
    if (isHome && currentScene !== undefined) {
      if (item.sceneIndex === undefined) {
        return location === item.href;
      }
      if (item.sceneIndex === 1 && currentScene === 1) return true;
      if (item.sceneIndex === 2 && currentScene === 2) return true;
      if (item.sceneIndex === 3 && (currentScene === 3 || currentScene === 4)) return true;
      if (item.sceneIndex === 5 && currentScene === 5) return true;
      if (item.sceneIndex === 6 && (currentScene === 6 || currentScene === 7)) return true;
      if (item.sceneIndex === 8 && currentScene === 8) return true;
      return currentScene === item.sceneIndex;
    }
    if ((item.href === "/about" || item.href === "/?scene=8") && (location === "/about" || location.includes("scene=8"))) return true;
    return false;
  };

  return (
    <header
      className={`thermos-nav ${open ? "thermos-nav--open" : ""}`}
    >
      <div className="thermos-nav__inner">
        <ThermosLogo inverted />
        <nav className="thermos-nav__links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item);
            if (isHome && onSelectScene && item.sceneIndex !== undefined) {
              return (
                <button
                  key={item.label}
                  type="button"
                  className={`nav-link-btn ${active ? "is-active" : ""}`}
                  onClick={() => handleClickItem(item)}
                >
                  <MagneticText>{item.label}</MagneticText>
                </button>
              );
            }
            return (
              <Link
                key={item.label}
                href={item.href || "/"}
                className={active ? "is-active" : ""}
                onClick={close}
              >
                <MagneticText>{item.label}</MagneticText>
              </Link>
            );
          })}
        </nav>
        <div className="thermos-nav__actions">
          <button
            type="button"
            className="nav-cta"
            onClick={
              onLaunch ??
              (() => {
                navigate("/intelligence");
              })
            }
          >
            <span>Launch Intelligence Map</span>
            <ArrowUpRight size={14} className="nav-cta__icon" />
          </button>
          <button
            type="button"
            className="nav-menu"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="thermos-nav__mobile" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item);
            return (
              <button
                key={item.label}
                type="button"
                className={active ? "is-active" : ""}
                onClick={() => handleClickItem(item)}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={14} />
              </button>
            );
          })}
          <button
            type="button"
            className="nav-cta nav-cta--mobile"
            onClick={
              onLaunch ??
              (() => {
                navigate("/intelligence");
              })
            }
          >
            <span>Launch Intelligence Map</span>
            <ArrowUpRight size={14} className="nav-cta__icon" />
          </button>
        </nav>
      )}
    </header>
  );
}
