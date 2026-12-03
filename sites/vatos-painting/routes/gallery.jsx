import PageHeader from "@/components/site/PageHeader";
import ClosingCta from "@/components/home/ClosingCta";
import { Image } from "@/components/ui/image";
import { IMAGES } from "@/lib/site";

export const page = {
  title: "Gallery — Vatos Painting, Bakersfield",
  description: "Interior, exterior and cabinet work by Vatos Painting in Bakersfield, California.",
  path: "/gallery",
};


const GALLERY = [
  { id: "hero", image: IMAGES.hero, caption: "Full exterior repaint", detail: "Two story home, trim and garage doors" },
  { id: "interior", image: IMAGES.interior, caption: "Living room refresh", detail: "Walls and ceiling, two coats" },
  { id: "cabinets", image: IMAGES.cabinets, caption: "Kitchen cabinets", detail: "Sprayed doors and drawers, new hardware" },
  { id: "trim", image: IMAGES.exterior, caption: "Fascia and trim", detail: "Stucco edge, crisp cut lines" },
  { id: "ceiling", image: IMAGES.ceiling, caption: "Vaulted ceiling", detail: "High walls, flawless ceiling" },
  { id: "tools", image: IMAGES.tools, caption: "Prep and protection", detail: "Every room covered before a brush moves" },
];

export default function GalleryPage() {
  return (
    <main>
      <section className="border-b border-border/60 bg-secondary/40">
        <div className="mx-auto max-w-7xl px-6 pb-14 pt-16 md:pb-20 md:pt-20">
          <p className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-muted-foreground">
            Gallery
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-[clamp(2rem,5vw,4rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.035em] text-foreground">
            The finish, up close
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Rooms, exteriors and kitchens finished by the crew. Every surface prepped, cut in and cleaned
            before we hand back the keys.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {GALLERY.map((item) => (
            <figure key={item.id} className="group">
              <div className="overflow-hidden bg-muted">
                <Image
                  src={item.image}
                  alt={item.caption}
                  className="aspect-[4/3] w-full transition duration-700 group-hover:scale-[1.02]"
                  fittingType="fill"
                />
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-b border-border/60 pb-4">
                <span className="font-display text-sm font-bold uppercase tracking-[0.1em] text-foreground">
                  {item.caption}
                </span>
                <span className="text-xs text-muted-foreground">{item.detail}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <ClosingCta />
    </main>
  );
}