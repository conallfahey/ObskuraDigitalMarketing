import { BUSINESS } from "@/lib/site";

const PROOF = [
  { value: BUSINESS.rating, label: "Google rating" },
  { value: "94", label: "Five-star reviews" },
  { value: "C-33", label: "Licensed contractor" },
  { value: "25+", label: "Projects completed" },
];

export default function ProofStrip() {
  return (
    <section className="border-b border-border/60 bg-background">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border/60 px-6 md:grid-cols-4">
        {PROOF.map((item) => (
          <div key={item.label} className="px-4 py-9 first:pl-0 md:px-8">
            <p className="font-display text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              {item.value}
            </p>
            <p className="mt-2 text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}