const BARS = [0, 1, 2, 3, 4].map((i) => ({ id: `load-${i}`, delay: `${-i * 0.2}s` }));

export default function Loading() {
  // El texto para lectores de pantalla sigue el idioma de <html lang>.
  const label = document.documentElement.lang === "en" ? "Loading…" : "Cargando…";
  return (
    <div role="status" className="home-grid flex min-h-screen items-center justify-center bg-stone-950">
      <div aria-hidden="true" className="flex h-8 items-end gap-1">
        {BARS.map((bar) => (
          <span key={bar.id} className="wave-bar h-full w-1.5 bg-stone-400" style={{ animationDelay: bar.delay }} />
        ))}
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
}
