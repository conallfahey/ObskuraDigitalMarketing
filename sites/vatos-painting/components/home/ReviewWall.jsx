import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { BUSINESS } from "@/lib/site";
import { REVIEWS } from "@/lib/reviews";

function Stars({ count }) {
  return (
    <span className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" />
      ))}
    </span>
  );
}

export default function ReviewWall() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <div className="flex flex-col gap-6 border-b border-border/60 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-muted-foreground">
            Google reviews
          </p>
          <h2 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-foreground md:text-5xl">
            Ninety-four people,
            <br />
            one verdict
          </h2>
        </div>
        <div className="flex items-end gap-4">
          <p className="font-display text-5xl font-extrabold leading-none tracking-tight text-foreground">
            {BUSINESS.rating}
          </p>
          <div className="pb-1">
            <Stars count={5} />
            <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {BUSINESS.reviewCount} reviews on Google
            </p>
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {REVIEWS.slice(0, 3).map((review) => (
          <figure key={review.name} className="flex flex-col border border-border bg-card p-7">
            <Stars count={review.rating} />
            <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-foreground/80">
              &ldquo;{review.text}&rdquo;
            </blockquote>
            <figcaption className="mt-6 border-t border-border pt-4 text-xs uppercase tracking-[0.16em] text-muted-foreground">
              {review.name} &middot; {review.service}
            </figcaption>
          </figure>
        ))}
      </div>

      <Link
        to="/reviews"
        className="mt-10 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-foreground transition hover:text-accent"
      >
        Read all {BUSINESS.reviewCount} reviews <span aria-hidden="true">&rarr;</span>
      </Link>
    </section>
  );
}