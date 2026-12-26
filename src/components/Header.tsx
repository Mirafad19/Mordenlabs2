import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { mordenLogo } from "../lib/images-base64";

const logoAsset = mordenLogo;

const NAV = [
  { label: "Home", to: "/" as const },
  { label: "Work", to: "/work" as const },
  { label: "Services", to: "/services" as const },
  { label: "Academy", to: "/academy" as const },
  { label: "About", to: "/about" as const },
  { label: "Contact", to: "/contact" as const },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let previous = window.scrollY;
    const onScroll = () => {
      const current = window.scrollY;
      if (current < 24) setHidden(false);
      else if (current > previous + 4) { setHidden(true); setOpen(false); }
      else if (current < previous - 4) setHidden(false);
      previous = current;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`sticky top-0 z-40 border-b-2 border-ink bg-background/90 backdrop-blur transition-transform duration-300 ease-out ${hidden ? "-translate-y-full" : "translate-y-0"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logoAsset}
            alt="Morden Labs"
            className="h-16 sm:h-20 md:h-24 w-auto object-contain transition-all hover:scale-[1.02] filter drop-shadow-md brightness-105"
          />
        </Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.label}
              to={n.to}
              activeProps={{ className: "text-white font-bold" }}
              inactiveProps={{ className: "text-neutral-400 font-medium" }}
              activeOptions={{ exact: true }}
              className="text-sm font-semibold uppercase tracking-wider transition-colors hover:text-accent-brand"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/contact"
          className="hidden lg:inline-flex items-center gap-2 brutal-border brutal-shadow-sm bg-accent-brand px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-orange-600 hover:-translate-x-[1px] hover:-translate-y-[1px]"
        >
          Get in touch <ArrowUpRight className="h-4 w-4" />
        </Link>
        <button
          aria-label="Menu"
          onClick={() => setOpen(!open)}
          className="lg:hidden brutal-border bg-card p-2 text-foreground"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t-2 border-ink bg-background lg:hidden">
          <div className="flex flex-col px-5 py-4">
            {NAV.map((n) => (
              <Link
                key={n.label}
                to={n.to}
                onClick={() => setOpen(false)}
                className="border-b border-neutral-800 py-3 font-semibold uppercase tracking-wide text-foreground hover:text-accent-brand"
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 brutal-border bg-accent-brand px-5 py-3 text-center font-bold text-white"
            >
              Get in touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

