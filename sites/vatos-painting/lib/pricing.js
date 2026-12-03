export const PAINT_TIERS = [
  { id: "standard", label: "Standard", note: "Quality finish, two coats", factor: 1 },
  { id: "premium", label: "Premium", note: "Premium washable finish", factor: 1.12 },
  { id: "eco", label: "Eco", note: "Zero-VOC, low odor", factor: 1.18 },
];

export const CONDITIONS = [
  { id: "good", label: "Good", note: "Minor patching", factor: 1 },
  { id: "fair", label: "Fair", note: "Patching and sanding", factor: 1.15 },
  { id: "rough", label: "Rough", note: "Repairs and priming", factor: 1.32 },
];

export const COLOR_CHANGES = [
  { id: "same", label: "Same color", factor: 1 },
  { id: "new", label: "New color", factor: 1 },
  { id: "dark", label: "Dark to light", factor: 1.08 },
];

export const ROOM_SIZES = [
  { id: "small", label: "Small", note: "Under 150 sq ft", sqft: 110 },
  { id: "medium", label: "Medium", note: "150 to 250 sq ft", sqft: 220 },
  { id: "large", label: "Large", note: "Over 250 sq ft", sqft: 340 },
];

export const HEIGHTS = [
  { id: "standard", label: "Standard", note: "8 to 10 ft", factor: 1 },
  { id: "high", label: "High", note: "10 to 14 ft", factor: 1.12 },
  { id: "vaulted", label: "Vaulted", note: "Over 14 ft", factor: 1.25 },
];

export const HOME_SIZES = [
  { id: "small", label: "Up to 1,500 sq ft", sqft: 1250 },
  { id: "medium", label: "1,500 to 2,200 sq ft", sqft: 1850 },
  { id: "large", label: "2,200 to 3,000 sq ft", sqft: 2600 },
  { id: "xl", label: "Over 3,000 sq ft", sqft: 3300 },
];

export const SIDINGS = [
  { id: "stucco", label: "Stucco", factor: 1 },
  { id: "wood", label: "Wood siding", factor: 1.12 },
  { id: "brick", label: "Brick or masonry", factor: 1.2 },
];

export const STORIES = [
  { id: "one", label: "One story", factor: 1 },
  { id: "two", label: "Two stories", factor: 1.12 },
  { id: "three", label: "Three or more", factor: 1.2 },
];

export const CABINET_FINISHES = [
  { id: "painted", label: "Painted now", factor: 1 },
  { id: "laminate", label: "Laminate", factor: 1.12 },
  { id: "stained", label: "Stained wood", factor: 1.18 },
];

const pick = (list, id) => list.find((item) => item.id === id) || list[0];
const round = (value) => Math.round(value / 10) * 10;
const total = (lines, key) => round(lines.reduce((sum, line) => sum + line[key], 0));

function build(lines, squareFeet) {
  return {
    lines: lines.map((line) => ({
      label: line.label,
      low: round(line.low),
      high: round(line.high),
    })),
    low: total(lines, "low"),
    high: total(lines, "high"),
    squareFeet: Math.round(squareFeet),
  };
}

function interior(input) {
  const rooms = Math.min(6, Math.max(1, Number(input.rooms) || 1));
  const room = pick(ROOM_SIZES, input.roomSize);
  const heightFactor = pick(HEIGHTS, input.height).factor;
  const factor =
    heightFactor *
    pick(CONDITIONS, input.condition).factor *
    pick(PAINT_TIERS, input.tier).factor *
    (input.colorChange === "dark" ? 1.08 : 1);

  const walls = room.sqft * 2.4 * rooms;
  const ceilings = room.sqft * rooms;
  const doors = Number(input.doors) || 0;

  const lines = [
    { label: `Walls, ${rooms} room${rooms > 1 ? "s" : ""}`, low: walls * 1.55 * factor, high: walls * 2.15 * factor },
  ];
  if (input.ceilings) {
    lines.push({ label: "Ceilings", low: ceilings * 1.35 * factor, high: ceilings * 1.85 * factor });
  }
  if (input.trim) {
    lines.push({ label: "Trim and baseboards", low: rooms * 95 * factor, high: rooms * 145 * factor });
  }
  if (input.doors > 0) {
    lines.push({ label: `Doors, ${input.doors}`, low: input.doors * 95 * factor, high: input.doors * 140 * factor });
  }
  return build(lines, walls + (input.ceilings ? ceilings : 0));
}

function exterior(input) {
  const home = pick(HOME_SIZES, input.homeSize);
  const factor =
    pick(STORIES, input.stories).factor *
    pick(SIDINGS, input.siding).factor *
    pick(CONDITIONS, input.condition).factor *
    pick(PAINT_TIERS, input.tier).factor;

  const walls = home.sqft * 1.2;
  const lines = [
    { label: "Walls, wash and two coats", low: walls * 1.9 * factor, high: walls * 2.9 * factor },
  ];
  if (input.trim) {
    lines.push({ label: "Fascia, soffit and trim", low: 520 * factor, high: 890 * factor });
  }
  if (input.doors > 0) {
    lines.push({ label: `Exterior doors, ${input.doors}`, low: input.doors * 180 * factor, high: input.doors * 320 * factor });
  }
  return build(lines, walls);
}

function cabinets(input) {
  const factor = pick(CABINET_FINISHES, input.finish).factor * pick(PAINT_TIERS, input.tier).factor;
  const fronts = input.doors + input.drawers;
  const lines = [
    { label: `Cabinet doors, ${input.doors}`, low: input.doors * 95 * factor, high: input.doors * 145 * factor },
  ];
  if (input.drawers > 0) {
    lines.push({ label: `Drawers, ${input.drawers}`, low: input.drawers * 70 * factor, high: input.drawers * 110 * factor });
  }
  if (input.hardware) {
    lines.push({ label: "New hardware fitted", low: input.doors * 9 * factor, high: input.drawers * 6 + input.doors * 14 * factor });
  }
  return build(lines, fronts);
}

export function computeEstimate(input) {
  if (input.service === "exterior") return exterior(input);
  if (input.service === "cabinets") return cabinets(input);
  return interior(input);
}

export function describeEstimate(quote, service) {
  return `${service} estimate $${quote.low.toLocaleString("en-US")} to $${quote.high.toLocaleString("en-US")} (${quote.squareFeet.toLocaleString("en-US")} sq ft)`;
}