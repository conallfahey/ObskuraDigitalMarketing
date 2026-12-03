import { Link } from "react-router-dom";
import { IMAGES } from "@/lib/site";

export default function EstimatorTeaser() {
  return (
    <section className="relative isolate overflow-hidden bg-primary">
      <img
        src={IMAGES.tools}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/60" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">
        <div>
          <p className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-accent">
            The estimator
          </p>
          <h2 className="mt-5 font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-primary-foreground md:text-5xl">
            Know the number
            <br />
            before you call
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-primary-foreground/70">
            Add the rooms, walls or cabinets you want done and watch the range move as you go. No
            waiting on a callback to hear a ballpark.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-primary-foreground/70">
            <li className="flex gap-3">
              <span className="text-accent">&mdash;</span> Interior, exterior and cabinet work
            </li>
            <li className="flex gap-3">
              <span className="text-accent">&mdash;</span> Adjust for prep, coats and ceiling height
            </li>
            <li className="flex gap-3">
              <span className="text-accent">&mdash;</span> Confirmed with a free on-site walkthrough
            </li>
          </ul>
          <Link
            to="/estimate"
            className="mt-10 inline-flex items-center gap-3 bg-accent px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-accent-foreground transition hover:bg-primary-foreground"
          >
            Open the estimator <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <div className="border border-border bg-background p-7 md:p-9">
          <p className="text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
            Sample estimate
          </p>
          <h3 className="mt-3 font-display text-lg font-bold uppercase tracking-tight text-foreground">
            Interior repaint, 3 rooms
          </h3>
          <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted-foreground">
            1,240 sq ft &middot; walls and ceilings &middot; 2 coats
          </p>

          <div className="mt-7 space-y-3 border-t border-border pt-6 text-sm">
            <div className="flex items-center justify-between text-muted-foreground">
              <span>Walls and ceilings</span>
              <span className="text-foreground">$1,860 &ndash; $2,470</span>
            </div>
            <div className="flex items-center justify-between text-muted-foreground">
              <span>Trim and doors</span>
              <span className="text-foreground">$380 &ndash; $520</span>
            </div>
            <div className="flex items-center justify-between text-muted-foreground">
              <span>Prep and protection</span>
              <span className="text-foreground">Included</span>
            </div>
          </div>

          <div className="mt-7 border-t border-border pt-6">
            <p className="text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
              Estimated range
            </p>
            <p className="mt-2 font-display text-3xl font-extrabold tracking-tight text-foreground">
              $2,240 &ndash; $2,990
            </p>
          </div>

          <Link
            to="/estimate"
            className="mt-7 flex items-center justify-between bg-secondary px-5 py-4 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-secondary-foreground transition hover:bg-foreground hover:text-background"
          >
            Start my estimate <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}