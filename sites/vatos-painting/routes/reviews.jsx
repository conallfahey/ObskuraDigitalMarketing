import { Star } from "lucide-react";
import ClosingCta from "@/components/home/ClosingCta";
import { BUSINESS, REVIEW_LINK } from "@/lib/site";
import { REVIEWS } from "@/lib/reviews";

export const page = {
  title: "Google reviews — Vatos Painting, Bakersfield",
  description: "Read what Bakersfield homeowners say about Vatos Painting. 5.0 from 94 Google reviews.",
  path: "/reviews",
};


function Stars({ count }) {
  return (
    <span className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" />
      ))}
    </span>
  );
}

export default function ReviewsPage() {
  return (
    <main>
      <section className="border-b border-border/60 bg-secondary/40">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-14 pt-16 md:grid-cols-12 md:items-end md:pb-20 md:pt-20">
          <div className="md:col-span-8">
            <p className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              Google reviews
            </p>
            <h1 className="mt-5 font-display text-[clamp(2rem,5vw,4rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.035em] text-foreground">
              What Bakersfield says
            </h1>
          </div>
          <div className="md:col-span-4 md:justify-self-end">
            <p className="font-display text-6xl font-extrabold leading-none tracking-tight text-foreground">
              {BUSINESS.rating}
            </p>
            <div className="mt-3 flex items-center gap-3">
              <Stars count={5} />
              <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {BUSINESS.reviewCount} reviews
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {REVIEWS.map((review) => (
            <figure key={review.name} className="flex flex-col border border-border bg-card p-8">
              <Stars count={review.rating} />
              <blockquote className="mt-5 flex-1 text-base leading-relaxed text-foreground/80">
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <figcaption className="mt-7 flex items-center justify-between border-t border-border pt-5 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                <span>{review.name}</span>
                <span>
                  {review.service} &middot; {review.date}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <a
          href={REVIEW_LINK}
          target="_blank"
          rel="noreferrer"
          className="mt-12 inline-flex items-center gap-3 border border-border px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-foreground transition hover:border-accent hover:text-accent"
        >
          Read every review on Google <span aria-hidden="true">&rarr;</span>
        </a>
      </section>

      <ClosingCta />
    </main>
  );
}