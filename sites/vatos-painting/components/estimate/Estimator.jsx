import { useState } from "react";
import InteriorFields from "./InteriorFields";
import ExteriorFields from "./ExteriorFields";
import CabinetFields from "./CabinetFields";
import EstimateSummary from "./EstimateSummary";
import { computeEstimate, describeEstimate } from "@/lib/pricing";

const TYPES = [
  { id: "interior", label: "Interior", note: "Rooms, walls, ceilings" },
  { id: "exterior", label: "Exterior", note: "Stucco, siding, trim" },
  { id: "cabinets", label: "Cabinets", note: "Doors, drawers, frames" },
];

const LABELS = {
  interior: "Interior repaint",
  exterior: "Exterior repaint",
  cabinets: "Cabinet refinishing",
};

export default function Estimator() {
  const [service, setService] = useState("interior");
  const [interior, setInterior] = useState({
    rooms: 3,
    roomSize: "medium",
    ceilings: true,
    trim: true,
    height: "standard",
    colorChange: "same",
    condition: "good",
    tier: "standard",
    doors: 0,
  });
  const [exterior, setExterior] = useState({
    homeSize: "medium",
    stories: "one",
    siding: "stucco",
    trim: true,
    doors: 2,
    condition: "good",
    tier: "standard",
  });
  const [cabinets, setCabinets] = useState({
    doors: 20,
    drawers: 8,
    finish: "painted",
    hardware: true,
    tier: "standard",
  });

  const active = service === "exterior" ? exterior : service === "cabinets" ? cabinets : interior;
  const setActive = service === "exterior" ? setExterior : service === "cabinets" ? setCabinets : setInterior;
  const label =
    service === "exterior" ? "Exterior repaint" : service === "cabinets" ? "Cabinet refinishing" : "Interior repaint";

  const quote = computeEstimate({ service, ...active });

  return (
    <div className="grid gap-10 md:grid-cols-12 md:gap-12">
      <div className="md:col-span-7">
        <p className="text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
          Step one &middot; pick the work
        </p>
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {TYPES.map((type) => (
            <button
              key={type.id}
              type="button"
              onClick={() => setService(type.id)}
              className={
                "flex flex-col justify-between border p-5 text-left transition " +
                (service === type.id
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-card text-foreground hover:border-foreground/40")
              }
            >
              <span className="block font-display text-[0.8rem] font-bold uppercase tracking-[0.08em]">
                {type.label}
              </span>
              <span className="mt-2 block text-[0.7rem] leading-snug opacity-60">{type.note}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 border border-border bg-card p-6 md:p-8">
          <p className="text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
            Step two &middot; add the detail
          </p>
          <div className="mt-6">
            {service === "interior" && <InteriorFields value={interior} onChange={(patch) => setActive({ ...interior, ...patch })} />}
            {service === "exterior" && <ExteriorFields value={exterior} onChange={(patch) => setExterior({ ...exterior, ...patch })} />}
            {service === "cabinets" && <CabinetFields value={cabinets} onChange={(patch) => setCabinets({ ...cabinets, ...patch })} />}
          </div>
        </div>
      </div>

      <div className="md:col-span-5">
        <div className="md:sticky md:top-28">
          <EstimateSummary quote={quote} service={label} summary={describeEstimate(quote, label)} />
        </div>
      </div>
    </div>
  );
}