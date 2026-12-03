import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS } from "@/lib/site";

const NAV = [
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/preview", label: "Preview" },
  { to: "/reviews", label: "Reviews" },
  { to: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-display text-xl font-extrabold uppercase tracking-[0.14em] text-foreground">
            Vatos
          </span>
          <span className="hidden text-[0.6rem] font-medium uppercase tracking-[0.22em] text-muted-foreground sm:block">
            Painting
          </span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-xs font-medium uppercase tracking-[0.12em] text-foreground/70 transition hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={BUSINESS.phoneHref}
            className="hidden items-center gap-2 text-sm text-foreground md:flex"
          >
            <Phone className="h-4 w-4 text-accent" />
            {BUSINESS.phone}
          </a>
          <Link
            to="/estimate"
            className="hidden bg-primary px-5 py-3 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-primary-foreground transition hover:bg-accent hover:text-accent-foreground sm:inline-block"
          >
            Instant estimate
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center border border-border text-foreground lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border/60 bg-background px-6 pb-8 pt-4 lg:hidden">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="block border-b border-border/50 py-4 font-display text-lg uppercase tracking-[0.12em] text-foreground"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/estimate"
            onClick={() => setOpen(false)}
            className="mt-5 flex items-center justify-center bg-primary px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground"
          >
            Instant estimate
          </Link>
          <a
            href={BUSINESS.phoneHref}
            className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground"
          >
            <Phone className="h-4 w-4" />
            {BUSINESS.phone}
          </a>
        </div>
      )}
    </header>
  );
}