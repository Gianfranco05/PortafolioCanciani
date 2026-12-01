// Panel con forma de ventana: barra de título, contenido y pie opcional.
export default function Window({
  title,
  badge,
  footer,
  children,
  className = "",
  titleAs: Title = "h2",
  titleClassName = "text-sm font-semibold text-white",
}) {
  return (
    <section className={`surface flex min-w-0 flex-col overflow-hidden rounded-lg border border-stone-700/70 ${className}`}>
      <header className="flex items-center justify-between gap-3 border-b border-stone-700/70 px-4 py-3">
        <Title className={`ui-label min-w-0 break-words ${titleClassName}`}>{title}</Title>
        {badge && <span className="shrink-0 rounded border border-stone-700/70 px-2 py-0.5 font-mono text-xs text-stone-400">{badge}</span>}
      </header>
      <div className="grow p-4">{children}</div>
      {footer && <div className="flex flex-wrap items-center gap-3 border-t border-stone-700/70 p-4">{footer}</div>}
    </section>
  );
}
