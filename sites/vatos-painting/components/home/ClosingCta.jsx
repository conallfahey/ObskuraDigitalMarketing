import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/site";

export default function ClosingCta() {
  return (
    <section className="border-t border-border/60 bg-accent">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-accent-foreground/60">
          Free estimate
        </p>
        <h2 className="mt-5 max-w-3xl font-display text-[clamp(2rem,5vw,3.75rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.035em] text-accent-foreground">
          Tell us the room. We will tell you the number.
        </h2>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            to="/estimate"
            className="inline-flex items-center gap-3 bg-primary px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground transition hover:bg-primary/85"
          >
            Build my estimate <span aria-hidden="true">&rarr;</span>
          </Link>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-3 border border-primary/25 px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-accent-foreground transition hover:border-primary"
          >
            Call {BUSINESS.phone}
          </a>
        </div>
      </div>
    </section>
  );
}