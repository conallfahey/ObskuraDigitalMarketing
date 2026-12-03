export function Image({ fittingType = "fill", style, ...props }) {
  return (
    <img
      decoding="async"
      {...props}
      style={{ objectFit: fittingType === "fill" ? "cover" : "contain", ...style }}
    />
  );
}
