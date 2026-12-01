// Pasos de un proceso en línea, con un brillo que los recorre. Los activos se resaltan.
export default function FlowStrip({ steps, label }) {
  return (
    <ol
      aria-label={label}
      className="flex flex-wrap gap-px overflow-hidden border border-stone-700/70 bg-stone-700/70"
    >
      {steps.map((step, i) => (
        <li key={step.id} className="surface relative flex min-w-0 flex-[1_1_40%] md:flex-1 items-center gap-3 overflow-hidden p-3 sm:p-4">
          <span
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded border font-mono text-xs font-semibold transition-colors ${
              step.active ? "border-stone-100 bg-stone-100 text-stone-950" : "border-stone-700 text-stone-500"
            }`}
          >
            {i + 1}
          </span>
          <span className={`min-w-0 text-sm transition-colors ${step.active ? "text-white" : "text-stone-500"}`}>{step.label}</span>
          <span
            aria-hidden="true"
            className="flow-sweep absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-stone-300 to-transparent"
            style={{ animationDelay: `${i * 0.5}s` }}
          />
        </li>
      ))}
    </ol>
  );
}
