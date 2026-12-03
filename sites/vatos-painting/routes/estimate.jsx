import Estimator from "@/components/estimate/Estimator";
import { BUSINESS } from "@/lib/site";

export const page = {
  title: "Instant estimate — Vatos Painting, Bakersfield",
  description:
    "Build an instant painting estimate for interior, exterior or cabinet work, then send it straight to the crew.",
  path: "/estimate",
};


export default function EstimatePage() {
  return (
    <main>
      <section className="border-b border-border/60 bg-secondary/40">
        <div className="mx-auto max-w-7xl px-6 pb-14 pt-16 md:pb-20 md:pt-20">
          <p className="text-[0.62rem] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            The estimator
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-[clamp(2rem,5vw,4rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.035em] text-foreground">
            Build your estimate
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Add the rooms, walls or cabinets you want done and watch the range move. Send it and Cesar
            confirms the number on a free walkthrough.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <Estimator />
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-16 md:pb-20">
        <div className="max-w-xl border-t border-border pt-6 text-[0.8rem] leading-relaxed text-muted-foreground">
          Ranges are built from Bakersfield labour, prep and material rates. Paint and materials are
          included. A walkthrough confirms the final price, and every estimate is free. Call{" "}
          {BUSINESS.phone} with anything the form cannot capture.
        </div>
      </section>
    </main>
  );
}