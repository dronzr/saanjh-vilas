
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import SampleBanner from "@/components/hotel/SampleBanner";
import { SITE_NAME } from "@/config/site";

const links = [
  { label: "Stay", to: "/#rooms" },
  { label: "Restaurant", to: "/restaurant" },
  { label: "Amenities", to: "/amenities" },
  { label: "Weddings", to: "/#weddings" },
  { label: "Gallery", to: "/#gallery" },
];

export default function StickyNav() {
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-foreground/10 bg-background/40 backdrop-blur-md">
      <SampleBanner />

      <nav
        className="royal-container relative flex h-20 items-center px-4 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr] md:px-8"
      >
        {/* Left: Desktop Nav */}
        <div className="hidden md:flex items-center gap-7 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-foreground/75">
          {links.map((l) => {
            const active = l.to.startsWith("/#") ? false : pathname === l.to;
            return (
              <Link
                key={l.label}
                to={l.to}
                className={`transition duration-300 hover:text-gold ${active ? "text-gold" : "text-foreground/75"}`}
              >
                {l.label}
              </Link>
            );
          })}
        </div>

        {/* Center: Logo - grid centers on desktop, absolute on mobile */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 md:static md:translate-x-0 md:translate-y-0 flex-1 flex justify-center md:justify-center pointer-events-none md:pointer-events-auto md:col-start-2">
          <Link to="/" className="font-display text-xl font-semibold tracking-wide text-foreground pointer-events-auto">
            {SITE_NAME}
          </Link>
        </div>

        {/* Right: Book/Reserve + Hamburger */}
        <div className="flex items-center gap-5 ml-auto md:ml-0 md:justify-end md:col-start-3">
          <Link
            to={onHome ? "/#booking" : "/restaurant#reserve"}
            className="hidden rounded-sm border border-foreground/20 bg-foreground/10 px-5 py-2.5 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-foreground backdrop-blur-md transition duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground sm:inline-flex"
          >
            {onHome ? "Book Now" : "Reserve Table"}
          </Link>
          <button
            className="md:hidden flex items-center justify-center p-2"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="h-6 w-6 text-foreground" />
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {menuOpen && (
          <div className="fixed inset-0 z-[999] bg-background/95 flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-foreground/10">
              <Link to="/" className="font-display text-xl font-semibold tracking-wide text-foreground" onClick={() => setMenuOpen(false)}>
                {SITE_NAME}
              </Link>
              <button aria-label="Close menu" onClick={() => setMenuOpen(false)}>
                <X className="h-7 w-7 text-foreground" />
              </button>
            </div>
            <div className="flex flex-col gap-2 mt-8 px-8">
              {links.map((l) => (
                <Link
                  key={l.label}
                  to={l.to}
                  className="py-4 text-lg font-semibold uppercase tracking-[0.18em] text-foreground border-b border-foreground/10"
                  onClick={() => setMenuOpen(false)}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to={onHome ? "/#booking" : "/restaurant#reserve"}
                className="mt-6 rounded border border-gold bg-gold/90 px-5 py-3 text-base font-bold uppercase tracking-[0.2em] text-background text-center"
                onClick={() => setMenuOpen(false)}
              >
                {onHome ? "Book Now" : "Reserve Table"}
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
