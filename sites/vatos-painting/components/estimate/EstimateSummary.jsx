import { useRef, useState } from "react";
import { submitLead } from "@/lib/api";

const TIMING = ["This week", "Next week", "Just pricing for now"];

const INPUT =
  "mt-2 w-full border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-accent";

export default function EstimateSummary({ quote, service, summary }) {
  const requestId = useRef(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "", timing: TIMING[0] });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const setField = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("saving");
    setError("");
    try {
      requestId.current ??= crypto.randomUUID();
      await submitLead({
        requestId: requestId.current,
        data: { ...form, source: "estimator", service, estimate_summary: summary },
      });
      setStatus("sent");
    } catch {
      setStatus("idle");
      setError("That did not send. Please call us and we will price it on the phone.");
    }
  }

  return (
    <div className="border border-border bg-card">
      <div className="border-b border-border p-6 md:p-8">
        <p className="text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
          Estimated range
        </p>
        <p className="mt-4 whitespace-nowrap font-display text-[clamp(1.7rem,2.4vw,2.35rem)] font-extrabold leading-none tracking-[-0.035em] text-foreground">
          ${quote.low.toLocaleString("en-US")} &ndash; ${quote.high.toLocaleString("en-US")}
        </p>
        <p className="mt-4 text-[0.62rem] uppercase tracking-[0.12em] text-muted-foreground">
          {quote.squareFeet.toLocaleString("en-US")} sq ft &middot; {service}
        </p>
        <p className="mt-1 text-[0.72rem] text-muted-foreground">Paint and materials included.</p>
      </div>

      <div className="space-y-3 border-b border-border p-6 text-[0.8rem] md:p-8">
        {quote.lines.map((line) => (
          <div key={line.label} className="flex items-baseline justify-between gap-4 text-muted-foreground">
            <span>{line.label}</span>
            <span className="whitespace-nowrap tabular-nums text-foreground">
              ${line.low.toLocaleString("en-US")} &ndash; ${line.high.toLocaleString("en-US")}
            </span>
          </div>
        ))}
      </div>

      <div className="p-6 md:p-8">
        {status === "sent" ? (
          <div>
            <p className="font-display text-lg font-bold uppercase tracking-tight text-foreground">
              Estimate sent
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Your estimate request is saved with {form.phone} as the callback number.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
              Send it to the crew
            </p>
            <input
              required
              value={form.name}
              onChange={(event) => setField("name", event.target.value)}
              className={INPUT}
              placeholder="Name"
            />
            <input
              required
              value={form.phone}
              onChange={(event) => setField("phone", event.target.value)}
              className={INPUT}
              placeholder="Phone"
            />
            <input
              type="email"
              value={form.email}
              onChange={(event) => setField("email", event.target.value)}
              className={INPUT}
              placeholder="Email (optional)"
            />
            <select
              value={form.timing}
              onChange={(event) => setField("timing", event.target.value)}
              className={INPUT}
            >
              {TIMING.map((timing) => (
                <option key={timing} value={timing}>
                  {timing}
                </option>
              ))}
            </select>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <button
              type="submit"
              disabled={status === "saving"}
              className="w-full bg-primary px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground transition hover:bg-accent hover:text-accent-foreground disabled:opacity-60"
            >
              {status === "saving" ? "Sending..." : "Send my estimate"}
            </button>
            <p className="text-xs leading-relaxed text-muted-foreground">
              A range, not a quote. Cesar confirms the number on a free walkthrough.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
