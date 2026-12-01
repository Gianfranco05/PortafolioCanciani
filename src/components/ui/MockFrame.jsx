// Marco común de las maquetas y portadas. Las maquetas son decorativas y se ocultan a lectores de pantalla.
export default function MockFrame({ title, badge, children, decorative = true, flush = false }) {
  return (
    <figure className="surface overflow-hidden rounded-lg border border-stone-700/70 shadow-2xl shadow-black/30" aria-hidden={decorative || undefined}>
      <figcaption className="flex items-center justify-between gap-3 border-b border-stone-700/70 px-4 py-2 text-sm text-stone-200">
        <span>{title}</span>
        <span className="rounded border border-stone-700/70 px-2 py-0.5 font-mono text-xs text-stone-400">{badge}</span>
      </figcaption>
      <div className={flush ? "" : "p-4"}>{children}</div>
    </figure>
  );
}
