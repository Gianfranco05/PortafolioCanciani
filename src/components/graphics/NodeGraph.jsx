import tr from "../../i18n/tr";

const TONES = {
  default: "border-stone-700 bg-stone-800 text-stone-200",
  solid: "border-stone-100 bg-stone-100 font-semibold text-stone-950",
  lost: "border-dashed border-red-400 bg-stone-800 text-base font-semibold text-red-400",
};

// Gráfico decorativo de nodos unidos por trazos con pulsos (coordenadas de 0 a 100).
export default function NodeGraph({ nodes, paths, lang, className = "aspect-[16/10]" }) {
  return (
    <div className={`relative w-full max-w-[540px] mx-auto ${className}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full overflow-visible">
        <g className="stroke-stone-700">
          {paths.map((d) => (
            <path key={d} d={d} fill="none" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ))}
        </g>
        <g className="graph-flow stroke-stone-300">
          {paths.map((d, i) => (
            <path
              key={d}
              d={d}
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ animationDelay: `-${(((i * 7) % 10) / 3).toFixed(1)}s` }}
            />
          ))}
        </g>
      </svg>
      {nodes.map((node) => (
        <span
          key={node.id}
          className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border px-2 py-1 sm:px-3 sm:py-1.5 font-mono text-[11px] sm:text-xs shadow-xl shadow-black/30 ${TONES[node.tone ?? "default"]}`}
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
        >
          {tr(node.label, lang)}
        </span>
      ))}
    </div>
  );
}
