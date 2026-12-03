import { Slider } from "@/components/ui/slider";
import ChoiceRow from "./ChoiceRow";
import ToggleRow from "./ToggleRow";
import { COLOR_CHANGES, CONDITIONS, HEIGHTS, PAINT_TIERS, ROOM_SIZES } from "@/lib/pricing";

export default function InteriorFields({ value, onChange }) {
  return (
    <div className="space-y-7">
      <div className="border-t border-border/60 pt-5">
        <div className="flex items-end justify-between">
          <p className="text-[0.66rem] uppercase tracking-[0.14em] text-muted-foreground">Rooms</p>
          <span className="font-display text-xl font-bold text-foreground">{value.rooms}</span>
        </div>
        <Slider
          className="mt-3"
          min={1}
          max={8}
          step={1}
          value={[value.rooms]}
          onValueChange={([rooms]) => onChange({ rooms })}
        />
      </div>
      <ChoiceRow label="Average room size" options={ROOM_SIZES} value={value.roomSize} onChange={(roomSize) => onChange({ roomSize })} />
      <ChoiceRow label="Ceiling height" options={HEIGHTS} value={value.height} onChange={(height) => onChange({ height })} />
      <ChoiceRow label="Condition" options={CONDITIONS} value={value.condition} onChange={(condition) => onChange({ condition })} />
      <ChoiceRow label="Color change" options={COLOR_CHANGES} value={value.colorChange} onChange={(colorChange) => onChange({ colorChange })} />
      <ChoiceRow label="Paint quality" options={PAINT_TIERS} value={value.tier} onChange={(tier) => onChange({ tier })} />
      <ToggleRow label="Ceilings included" checked={value.ceilings} onChange={(ceilings) => onChange({ ceilings })} />
      <ToggleRow label="Trim and baseboards" checked={value.trim} onChange={(trim) => onChange({ trim })} />
      <div className="border-t border-border/60 pt-5">
        <div className="flex items-end justify-between">
          <p className="text-[0.66rem] uppercase tracking-[0.14em] text-muted-foreground">Doors to paint</p>
          <span className="font-display text-xl font-bold text-foreground">{value.doors}</span>
        </div>
        <Slider
          className="mt-3"
          min={0}
          max={10}
          step={1}
          value={[value.doors]}
          onValueChange={([doors]) => onChange({ doors })}
        />
      </div>
    </div>
  );
}