import SortBars from "./SortBars";

const WAVE = Array.from({ length: 12 }, (_, i) => ({ id: `wave-${i}`, delay: `${-((i * 7) % 12) / 10}s` }));

// Gráfico decorativo de cada demo del Lab.
export default function DemoArt({ id }) {
  if (id === "facetrack") {
    return (
      <div className="h-full min-h-20 bg-[radial-gradient(var(--color-stone-600)_1px,transparent_1.5px)] bg-[length:14px_14px] [mask-image:radial-gradient(ellipse_30%_55%_at_50%_50%,#000_60%,transparent_100%)]" />
    );
  }
  if (id === "synctune") {
    return (
      <div className="flex h-full min-h-20 items-end gap-1">
        {WAVE.map((bar) => (
          <span key={bar.id} className="wave-bar h-full flex-1 bg-stone-600" style={{ animationDelay: bar.delay }} />
        ))}
      </div>
    );
  }
  if (id === "siem") {
    return <div className="radar-sweep mx-auto h-24 w-24 rounded-full border border-stone-700" />;
  }
  if (id === "algoritmos") return <SortBars />;
  return null;
}
