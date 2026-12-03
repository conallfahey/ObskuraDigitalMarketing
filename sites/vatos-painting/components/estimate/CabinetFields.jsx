import { Slider } from "@/components/ui/slider";
import ChoiceRow from "./ChoiceRow";
import ToggleRow from "./ToggleRow";
import { CABINET_FINISHES, PAINT_TIERS } from "@/lib/pricing";

export default function CabinetFields({ value, onChange }) {
  return (
    <div className="space-y-7">
      <div className="border-t border-border/60 pt-5">
        <div className="flex items-end justify-between">
          <p className="text-[0.66rem] uppercase tracking-[0.14em] text-muted-foreground">Cabinet doors</p>
          <span className="font-display text-xl font-bold text-foreground">{value.doors}</span>
        </div>
        <Slider
          className="mt-3"
          min={4}
          max={40}
          step={1}
          value={[value.doors]}
          onValueChange={([doors]) => onChange({ doors })}
        />
      </div>
      <div className="border-t border-border/60 pt-5">
        <div className="flex items-end justify-between">
          <p className="text-[0.66rem] uppercase tracking-[0.14em] text-muted-foreground">Drawers</p>
          <span className="font-display text-xl font-bold text-foreground">{value.drawers}</span>
        </div>
        <Slider
          className="mt-3"
          min={0}
          max={20}
          step={1}
          value={[value.drawers]}
          onValueChange={([drawers]) => onChange({ drawers })}
        />
      </div>
      <ChoiceRow label="Current finish" options={CABINET_FINISHES} value={value.finish} onChange={(finish) => onChange({ finish })} />
      <ChoiceRow label="Paint quality" options={PAINT_TIERS} value={value.tier} onChange={(tier) => onChange({ tier })} />
      <ToggleRow label="Fit new hardware" checked={value.hardware} onChange={(hardware) => onChange({ hardware })} />
    </div>
  );
}