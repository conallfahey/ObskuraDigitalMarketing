import { Switch } from "@/components/ui/switch";

export default function ToggleRow({ label, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-border/60 pt-5">
      <span className="text-[0.8rem] text-foreground">{label}</span>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}