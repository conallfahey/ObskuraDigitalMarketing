import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import { Image } from "@/components/ui/image";
import { BUSINESS, IMAGES } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-primary">
      <Image
        src={IMAGES.hero}
        alt="Freshly painted two-story home exterior at golden hour"
        className="absolute inset-0 h-full w-full"
        fittingType="fill"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/45 to-primary/95" />
      <div className="absolute inset-y-0 left-[8%] hidden w-px bg-primary-foreground/15 md:block" />

      <div className="relative mx-auto flex min-h-[86vh] max-w-7xl flex-col justify-end px-6 pb-16 pt-28 md:pb-20">
        <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-primary-foreground/60">
          Bakersfield &middot; Licensed C-33 contractor
        </p>
        <h1 className="mt-7 font-display text-[clamp(2.6rem,7vw,5.5rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.035em] text-primary-foreground">
          Precision
          <br />
          on every surface
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-primary-foreground/75">
          Interior, exterior and cabinet painting by a licensed crew. Ninety-four five-star Google
          reviews, and a finish you can see before we lift a brush.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            to="/estimate"
            className="group inline-flex items-center gap-3 bg-primary px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground ring-1 ring-primary-foreground/25 transition hover:bg-accent hover:text-accent-foreground"
          >
            Build an instant estimate
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
          <Link
            to="/preview"
            className="inline-flex items-center gap-2 border border-primary-foreground/25 px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground/85 transition hover:border-accent hover:text-accent"
          >
            See it on my home
          </Link>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-primary-foreground/15 pt-6">
          <span className="flex items-center gap-2 text-sm text-primary-foreground/80">
            <span className="flex gap-0.5" aria-hidden="true">
              <Star className="h-3.5 w-3.5 fill-accent text-accent" />
              <Star className="h-3.5 w-3.5 fill-accent text-accent" />
              <Star className="h-3.5 w-3.5 fill-accent text-accent" />
              <Star className="h-3.5 w-3.5 fill-accent text-accent" />
              <Star className="h-3.5 w-3.5 fill-accent text-accent" />
            </span>
            5.0 &middot; 94 Google reviews
          </span>
          <span className="hidden h-4 w-px bg-primary-foreground/20 sm:block" aria-hidden="true" />
          <span className="text-sm text-primary-foreground/60">Free on-site estimates</span>
          <span className="hidden h-4 w-px bg-primary-foreground/20 sm:block" aria-hidden="true" />
          <span className="text-sm text-primary-foreground/60">Interior &amp; commercial</span>
        </div>
      </div>
    </section>
  );
}