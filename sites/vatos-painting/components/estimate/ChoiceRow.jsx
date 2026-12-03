export default function ChoiceRow({ label, options, value, onChange }) {
  const active = options.find((option) => option.id === value) || options[0];

  return (
    <div className="border-t border-border/60 pt-5">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[0.66rem] uppercase tracking-[0.14em] text-muted-foreground">{label}</p>
        {active?.note && <span className="text-[0.72rem] text-muted-foreground/80">{active.note}</span>}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            className={
              "border px-3.5 py-2 text-[0.72rem] font-medium transition " +
              (option.id === value
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-background text-foreground/70 hover:border-foreground/40")
            }
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}