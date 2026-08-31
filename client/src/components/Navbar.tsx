// Editorial Earth Observation — thin instrument header; navigation changes tone over the map and white scenes.
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ThermosLogo } from "./ThermosLogo";

interface NavbarProps { light?: boolean; onLaunch?: () => void; }

export function Navbar({ light = false, onLaunch }: NavbarProps) {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  const dashboard = location === "/intelligence";
  const close = () => setOpen(false);
  const links = [
    { label: "Overview", href: "/" },
    { label: "Intelligence", href: "/intelligence" },
    { label: "Capabilities", href: "/#capabilities" },
    { label: "Live Map", href: "/intelligence" },
    { label: "About", href: "/about" },
  ];
  return (
    <header className={`thermos-nav ${light || dashboard ? "thermos-nav--light" : ""} ${open ? "thermos-nav--open" : ""}`}>
      <div className="thermos-nav__inner">
        <ThermosLogo inverted={!light && !dashboard} />
        <nav className="thermos-nav__links" aria-label="Primary navigation">
          {links.map((link) => <Link key={link.label} href={link.href} className={location === link.href ? "is-active" : ""} onClick={close}>{link.label}</Link>)}
        </nav>
        <div className="thermos-nav__actions">
          <button type="button" className="nav-cta" onClick={onLaunch ?? (() => { window.location.href = "/intelligence"; })}>Launch Intelligence Map <span>↗</span></button>
          <button type="button" className="nav-menu" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen((value) => !value)}>{open ? <X size={19} /> : <Menu size={19} />}</button>
        </div>
      </div>
      {open && <nav className="thermos-nav__mobile" aria-label="Mobile navigation">{links.map((link) => <Link key={link.label} href={link.href} onClick={close}>{link.label}<span>↗</span></Link>)}<button type="button" onClick={onLaunch ?? (() => { window.location.href = "/intelligence"; })}>Launch Intelligence Map <span>↗</span></button></nav>}
    </header>
  );
}
