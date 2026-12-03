const STEPS = [
  {
    id: "walkthrough",
    title: "Walkthrough",
    body: "We visit, measure, and talk through what you actually want the room to feel like.",
  },
  {
    id: "scope",
    title: "Color and scope",
    body: "Sheen, color and finish chosen from real samples, then written into a fixed scope.",
  },
  {
    id: "prep",
    title: "Prep and protect",
    body: "Furniture moved, floors covered, surfaces patched, sanded and primed properly.",
  },
  {
    id: "finish",
    title: "Finish and review",
    body: "Two coats, a clean site and a walkthrough before we ask for a single dollar.",
  },
];

export default function ProcessSteps() {
  return (
    <section className="border-t border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              How it runs
            </p>
            <h2 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-foreground md:text-5xl">
              Four steps, no surprises
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            The same sequence on a hallway and on a whole house, so you always know what happens next.
          </p>
        </div>

        <div className="mt-12 grid gap-px bg-border md:grid-cols-4">
          {STEPS.map((step, index) => (
            <div key={step.id} className="bg-background p-7">
              <p className="font-display text-5xl font-extrabold leading-none tracking-tight text-border">
                0{index + 1}
              </p>
              <h3 className="mt-6 font-display text-lg font-bold uppercase tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}