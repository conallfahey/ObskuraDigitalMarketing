import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Upload } from "lucide-react";
import { Image } from "@/components/ui/image";
import { renderRepaintPreview } from "@/lib/api";
import { PAINT_COLORS } from "@/lib/palette";

const SURFACES = [
  { id: "interior", label: "Interior walls" },
  { id: "exterior", label: "Exterior walls" },
];

export default function RepaintStudio() {
  const [photo, setPhoto] = useState(null);
  const [localPreview, setLocalPreview] = useState("");
  const [color, setColor] = useState(PAINT_COLORS[2]);
  const [surface, setSurface] = useState("interior");
  const [result, setResult] = useState("");
  const [rendering, setRendering] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => () => { if (localPreview) URL.revokeObjectURL(localPreview); }, [localPreview]);
  useEffect(() => () => { if (result) URL.revokeObjectURL(result); }, [result]);

  function handleFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    event.target.value = "";
    setError("");
    setResult("");
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 8_000_000) {
      setPhoto(null);
      setLocalPreview("");
      setError("Choose a JPG, PNG or WebP photo under 8 MB.");
      return;
    }
    setPhoto(file);
    setLocalPreview(URL.createObjectURL(file));
  }

  async function handleRender() {
    if (!photo) {
      setError("Add a photo of the room first.");
      return;
    }
    setRendering(true);
    setError("");
    try {
      const image = await renderRepaintPreview(photo, color, surface);
      setResult(URL.createObjectURL(image));
    } catch {
      setError("That render did not come back. Try another photo, or call us for a sample.");
    } finally {
      setRendering(false);
    }
  }

  return (
    <div className="grid gap-10 md:grid-cols-12 md:gap-12">
      <div className="md:col-span-5">
        <label className="flex cursor-pointer flex-col items-center justify-center border border-dashed border-border bg-card px-6 py-12 text-center transition hover:border-accent">
          <Upload className="h-6 w-6 text-accent" />
          <span className="mt-4 font-display text-sm font-bold uppercase tracking-[0.12em] text-foreground">
            {photo ? "Photo ready" : "Add a photo of your room"}
          </span>
          <span className="mt-2 text-xs text-muted-foreground">
            Straight-on, daylight, one wall or the front of the house
          </span>
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFile} disabled={rendering} className="sr-only" />
        </label>

        <div className="mt-6">
          <p className="text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">Surface</p>
          <div className="mt-3 flex gap-2">
            {SURFACES.map((item) => (
              <button
                key={item.id}
                type="button"
                disabled={rendering}
                onClick={() => setSurface(item.id)}
                className={
                  "border px-4 py-2.5 text-xs font-medium transition " +
                  (surface === item.id
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-foreground/70 hover:border-foreground/40")
                }
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <p className="text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
            Colour &middot; {color.name}
          </p>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {PAINT_COLORS.map((swatch) => (
              <button
                key={swatch.hex}
                type="button"
                disabled={rendering}
                onClick={() => setColor(swatch)}
                aria-label={swatch.name}
                title={swatch.name}
                style={{ backgroundColor: swatch.hex }}
                className={
                  "aspect-square border-2 transition " +
                  (swatch.hex === color.hex ? "border-foreground" : "border-transparent hover:border-foreground/30")
                }
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleRender}
          disabled={rendering}
          className="mt-7 w-full bg-primary px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground transition hover:bg-accent hover:text-accent-foreground disabled:opacity-60"
        >
          {rendering ? "Painting your photo..." : "Show me this color"}
        </button>
        {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Your photo is sent for processing when you request a preview.
        </p>
      </div>

      <div className="md:col-span-7">
        <div className="relative aspect-[4/3] w-full overflow-hidden border border-border bg-secondary">
          {result ? (
            <Image src={result} alt="Repaint preview" className="h-full w-full" fittingType="fill" />
          ) : localPreview ? (
            <img src={localPreview} alt="Your uploaded room" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full flex-col items-center justify-center px-8 text-center">
              <p className="font-display text-lg font-bold uppercase tracking-[0.12em] text-foreground/40">
                Your preview lands here
              </p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted-foreground">
                Add a photo, pick a colour, and we will render the room in that finish.
              </p>
            </div>
          )}
          {rendering && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-primary/80 text-center">
              <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground">
                Rolling it on
              </p>
              <p className="mt-2 text-xs text-primary-foreground/60">This can take up to a minute.</p>
            </div>
          )}
        </div>

        {result && (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link
              to="/estimate"
              className="inline-flex items-center gap-3 bg-accent px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent-foreground transition hover:bg-foreground hover:text-background"
            >
              Price this colour <span aria-hidden="true">&rarr;</span>
            </Link>
            <a
              href={result}
              target="_blank"
              rel="noreferrer"
              className="border border-border px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground transition hover:border-accent hover:text-accent"
            >
              Open full size
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
