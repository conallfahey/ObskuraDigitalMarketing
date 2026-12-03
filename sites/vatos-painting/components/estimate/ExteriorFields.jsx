import { Slider } from "@/components/ui/slider";
import ChoiceRow from "./ChoiceRow";
import ToggleRow from "./ToggleRow";
import { CONDITIONS, HOME_SIZES, PAINT_TIERS, SIDINGS, STORIES } from "@/lib/pricing";

export default function ExteriorFields({ value, onChange }) {
  return (
    <div className="space-y-7">
      <ChoiceRow label="Home size" options={HOME_SIZES} value={value.homeSize} onChange={(homeSize) => onChange({ homeSize })} />
      <ChoiceRow label="Stories" options={STORIES} value={value.stories} onChange={(stories) => onChange({ stories })} />
      <ChoiceRow label="Surface" options={SIDINGS} value={value.siding} onChange={(siding) => onChange({ siding })} />
      <ChoiceRow label="Condition" options={CONDITIONS} value={value.condition} onChange={(condition) => onChange({ condition })} />
      <ChoiceRow label="Paint quality" options={PAINT_TIERS} value={value.tier} onChange={(tier) => onChange({ tier })} />
      <ToggleRow label="Fascia, soffit and trim" checked={value.trim} onChange={(trim) => onChange({ trim })} />
      <div className="border-t border-border/60 pt-5">
        <div className="flex items-end justify-between">
          <p className="text-[0.66rem] uppercase tracking-[0.14em] text-muted-foreground">Exterior doors</p>
          <span className="font-display text-xl font-bold text-foreground">{value.doors}</span>
        </div>
        <Slider
          className="mt-3"
          min={0}
          max={8}
          step={1}
          value={[value.doors]}
          onValueChange={([doors]) => onChange({ doors })}
        />
      </div>
    </div>
  );
}