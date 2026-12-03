import { Link } from "react-router-dom";
import { Phone, MapPin, Clock } from "lucide-react";
import { BUSINESS } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="border-t border-border/10 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-extrabold uppercase leading-none tracking-[0.1em]">
              Vatos
            </p>
            <p className="mt-2 text-[0.6rem] uppercase tracking-[0.26em] text-primary-foreground/50">
              Painting
            </p>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-primary-foreground/60">
              {BUSINESS.tagline} Residential and commercial painting in Bakersfield, California.
            </p>
          </div>

          <div className="flex flex-col gap-3 text-sm md:col-span-3">
            <p className="text-[0.6rem] uppercase tracking-[0.2em] text-primary-foreground/40">
              Studio
            </p>
            <p className="flex gap-2 text-primary-foreground/70">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{BUSINESS.address}</span>
            </p>
            <p className="flex gap-2 text-primary-foreground/70">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
            </p>
            <p className="flex gap-2 text-primary-foreground/70">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{BUSINESS.hours}</span>
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-[0.6rem] uppercase tracking-[0.2em] text-primary-foreground/40">
              Start here
            </p>
            <Link
              to="/estimate"
              className="mt-5 flex items-center justify-between border border-primary-foreground/25 px-5 py-4 font-display text-sm uppercase tracking-[0.1em] text-primary-foreground transition hover:bg-accent hover:text-accent-foreground"
            >
              Build your estimate <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              to="/preview"
              className="mt-3 flex items-center justify-between border border-primary-foreground/25 px-5 py-4 font-display text-xs uppercase tracking-[0.1em] text-primary-foreground transition hover:bg-accent hover:text-accent-foreground"
            >
              See it on your home <span aria-hidden="true">&rarr;</span>
            </Link>
            <p className="mt-5 text-xs leading-relaxed text-primary-foreground/40">
              {BUSINESS.license} &middot; License verified
            </p>
            <a
              href={BUSINESS.facebook}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block text-xs uppercase tracking-[0.2em] text-primary-foreground/50 hover:text-accent"
            >
              Facebook
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-primary-foreground/10 pt-6 text-xs text-primary-foreground/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS.legalName}. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5" />
            {BUSINESS.hours}
          </p>
        </div>
      </div>
    </footer>
  );
}