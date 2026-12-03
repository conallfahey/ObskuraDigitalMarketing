import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { SERVICES } from "@/lib/site";

export default function ServicePillars() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <div className="flex flex-col gap-6 border-b border-border/60 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-muted-foreground">
            What we do
          </p>
          <h2 className="mt-4 max-w-xl font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-foreground md:text-5xl">
            Three surfaces, one standard
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          Every job runs the same way: protect the space, prep the surface properly, and finish it to a
          line you would pay for twice.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {SERVICES.map((service, index) => (
          <article key={service.id} className="group">
            <div className="relative overflow-hidden bg-muted">
              <Image
                src={service.image}
                alt={service.title}
                className="aspect-[4/5] w-full transition duration-700 group-hover:scale-[1.03]"
                fittingType="fill"
              />
              <span className="absolute left-4 top-4 bg-background/90 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-foreground">
                0{index + 1}
              </span>
            </div>
            <div className="mt-6 flex items-start justify-between gap-4">
              <h3 className="font-display text-xl font-bold uppercase tracking-tight text-foreground">
                {service.title}
              </h3>
              <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-accent transition group-hover:-translate-y-1 group-hover:translate-x-1" />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.copy}</p>
          </article>
        ))}
      </div>

      <p className="mt-12 text-sm text-muted-foreground">
        Plus drywall repair, light carpentry, and light electrical and plumbing work.{" "}
        <Link to="/services" className="text-foreground underline decoration-accent underline-offset-4">
          Full service list
        </Link>
      </p>
    </section>
  );
}