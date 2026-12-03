import PageHeader from "@/components/site/PageHeader";
import ProcessSteps from "@/components/home/ProcessSteps";
import ClosingCta from "@/components/home/ClosingCta";
import { Image } from "@/components/ui/image";
import { IMAGES } from "@/lib/site";

export const page = {
  title: "Services — Vatos Painting, Bakersfield",
  description:
    "Interior painting, exterior painting, cabinet refinishing, drywall repair, light carpentry and light electrical and plumbing work in Bakersfield, CA.",
  path: "/services",
};


const ROWS = [
  {
    id: "interior",
    title: "Interior painting",
    image: IMAGES.interior,
    body: "Whole homes, single rooms, ceilings, trim and doors. Furniture moved, floors covered, and cut lines taped to a hard edge.",
    points: [
      "Walls, ceilings and full color changes",
      "Trim, baseboards, casings and doors",
      "Zero-VOC finishes for nurseries and pets",
      "High and vaulted ceilings",
    ],
  },
  {
    id: "exterior",
    title: "Exterior painting",
    title2: "",
    image: IMAGES.exterior,
    body: "Stucco, siding, fascia, soffit, shutters and garage doors. Washed, sealed and finished to hold up to valley sun.",
    points: [
      "Pressure washing and surface prep",
      "Stucco, wood siding and masonry",
      "Fascia, soffit, shutters and trim",
      "Garage and exterior doors",
    ],
  },
  {
    id: "cabinets",
    title: "Cabinet refinishing",
    title2: "",
    image: IMAGES.cabinets,
    body: "Kitchens sprayed to a factory-smooth finish. Doors, drawers, boxes and hardware, without the cost of a remodel.",
    points: [
      "Doors, drawers and cabinet boxes",
      "Sprayed, factory-smooth finish",
      "New hardware fitted",
      "Laminate and stained wood refinished",
    ],
  },
];

const EXTRAS = [
  "Drywall repair and patching",
  "Light carpentry and trim work",
  "Light electrical work",
  "Light plumbing work",
];

export default function ServicesPage() {
  return (
    <main>
      <section className="border-b border-border/60 bg-secondary/40">
        <div className="mx-auto max-w-7xl px-6 pb-14 pt-16 md:pb-20 md:pt-20">
          <p className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-muted-foreground">
            Services
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-[clamp(2rem,5vw,4rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.035em] text-foreground">
            One crew for the whole surface
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Residential and commercial painting in Bakersfield, plus the repairs that come up along the way.
            Free estimates on every job.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6">
        {ROWS.map((row, index) => (
          <section
            key={row.id}
            className="grid items-center gap-10 border-b border-border/60 py-16 md:grid-cols-2 md:gap-16 md:py-20"
          >
            <div className={index % 2 === 1 ? "md:order-2" : ""}>
              <p className="text-[0.6rem] uppercase tracking-[0.22em] text-accent">0{index + 1}</p>
              <h2 className="mt-4 font-display text-2xl font-extrabold uppercase tracking-tight text-foreground md:text-4xl">
                {row.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">{row.body}</p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {row.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm text-foreground/75">
                    <span className="text-accent">&mdash;</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <img
              src={row.image}
              alt={row.title}
              className="aspect-[5/4] w-full object-cover"
            />
          </section>
        ))}
      </div>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid gap-8 border border-border bg-card p-8 md:grid-cols-3 md:p-10">
          <div>
            <h2 className="font-display text-xl font-bold uppercase tracking-tight text-foreground">
              Also on the truck
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              The small jobs that decide whether a paint job actually lasts.
            </p>
          </div>
          <ul className="space-y-3 text-sm text-muted-foreground md:col-span-2 md:grid md:grid-cols-2 md:gap-x-8 md:space-y-0">
            <li>Drywall repair and patching</li>
            <li>Light carpentry</li>
            <li>Light electrical work</li>
            <li>Light plumbing work</li>
            <li>Pressure washing</li>
            <li>Cabinet hardware and rehangs</li>
          </ul>
        </div>
      </section>
    </main>
  );
}