import { useRef, useState } from "react";
import { MapPin, Phone, Clock, ShieldCheck } from "lucide-react";
import { BUSINESS } from "@/lib/site";
import { submitLead } from "@/lib/api";

export const page = {
  title: "Contact — Vatos Painting, Bakersfield",
  description: "Call (661) 805-4663 or send a message. Free painting estimates across Bakersfield, California.",
  path: "/contact",
};


const SERVICES = [
  "Interior painting",
  "Exterior painting",
  "Cabinet refinishing",
  "Drywall or repairs",
  "Something else",
];

const INPUT =
  "mt-2 w-full border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-accent";

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}

export default function ContactPage() {
  const requestId = useRef(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: SERVICES[0],
    message: "",
  });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const setField = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("saving");
    setError("");
    try {
      requestId.current ??= crypto.randomUUID();
      await submitLead({ requestId: requestId.current, data: { ...form, source: "contact" } });
      setStatus("sent");
    } catch {
      setStatus("idle");
      setError("That did not go through. Please call us and we will pick up.");
    }
  }

  return (
    <main>
      <section className="border-b border-border/60 bg-secondary/40">
        <div className="mx-auto max-w-7xl px-6 pb-14 pt-16 md:pb-20 md:pt-20">
          <p className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-muted-foreground">
            Contact
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-[clamp(2rem,5vw,4rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.035em] text-foreground">
            Let us look at the room
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Call, text or send a note. Cesar answers, quotes and walks the job himself.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-12 md:gap-16 md:py-20">
        <div className="md:col-span-5">
          <a
            href={BUSINESS.phoneHref}
            className="font-display text-3xl font-extrabold tracking-tight text-foreground hover:text-accent"
          >
            {BUSINESS.phone}
          </a>
          <div className="mt-8 space-y-5 text-sm text-muted-foreground">
            <p className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              {BUSINESS.address}
            </p>
            <p className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              {BUSINESS.hours}
            </p>
            <p className="flex gap-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              {BUSINESS.license}, license verified
            </p>
          </div>
          <a
            href={BUSINESS.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-block border border-border px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-foreground transition hover:border-accent hover:text-accent"
          >
            Open in maps
          </a>
        </div>

        <div className="md:col-span-7">
          {status === "sent" ? (
            <div className="border border-accent bg-card p-8">
              <p className="font-display text-xl font-bold uppercase tracking-tight text-foreground">
                That is with us
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Thanks {form.name}. Your request is saved with {form.phone} as the callback number.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 border border-border bg-card p-6 md:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name">
                  <input
                    required
                    value={form.name}
                    onChange={(event) => setField("name", event.target.value)}
                    className={INPUT}
                    placeholder="Your name"
                  />
                </Field>
                <Field label="Phone">
                  <input
                    required
                    value={form.phone}
                    onChange={(event) => setField("phone", event.target.value)}
                    className={INPUT}
                    placeholder="(661) 000-0000"
                  />
                </Field>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Email">
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) => setField("email", event.target.value)}
                    className={INPUT}
                  />
                </Field>
                <Field label="What needs painting">
                  <select
                    value={form.service}
                    onChange={(event) => setField("service", event.target.value)}
                    className={INPUT}
                  >
                    {SERVICES.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
              <Field label="Anything we should know">
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(event) => setField("message", event.target.value)}
                  className={INPUT}
                />
              </Field>
              {error && <p className="text-sm text-destructive">{error}</p>}
              <button
                type="submit"
                disabled={status === "saving"}
                className="w-full bg-primary px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground transition hover:bg-accent hover:text-accent-foreground disabled:opacity-60"
              >
                {status === "saving" ? "Sending..." : "Send message"}
              </button>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Every estimate is free. We reply within one business day.
              </p>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
