import RepaintStudio from "@/components/preview/RepaintStudio";
import ClosingCta from "@/components/home/ClosingCta";

export const page = {
  title: "See it on your home — Vatos Painting",
  description: "Upload a photo of your room or house, pick a colour, and see the repaint before you commit.",
  path: "/preview",
};


const NOTES = [
  { title: "Take one photo", body: "Stand back, get the whole wall or the front of the house, daylight if you can." },
  { id: "pick", title: "Pick the colour", body: "Ten finishes we use most, from alabaster to obsidian." },
  { id: "render", title: "See it rendered", body: "A photoreal preview of that colour on your surface in about twenty seconds." },
];

export default function PreviewPage() {
  return (
    <main>
      <section className="border-b border-border/60 bg-secondary/40">
        <div className="mx-auto max-w-7xl px-6 pb-14 pt-16 md:pb-20 md:pt-20">
          <p className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-muted-foreground">
            Preview
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-[clamp(2rem,5vw,4rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.035em] text-foreground">
            See it on your own walls
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Add a photo of the room or the front of the house, choose a colour, and we will paint it for
            you in the browser before anyone opens a can.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <RepaintStudio />
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-16 md:pb-20">
        <div className="grid gap-6 border-t border-border pt-10 md:grid-cols-3">
          {NOTES.map((step) => (
            <div key={step.id}>
              <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-foreground">
                {step.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-xs leading-relaxed text-muted-foreground">
          The preview is a colour guide, not a rendering of the final job. Cesar brings physical samples to
          the walkthrough so you can see the colour in your own light.
        </p>
      </section>

      <ClosingCta />
    </main>
  );
}