// Celda con una métrica en vivo (va dentro de una grilla CELLS).
export default function Metric({ label, value, sub }) {
  return (
    <div className="surface min-w-0 p-3 sm:p-4">
      <p className="break-words text-[10px] sm:text-[11px] uppercase tracking-wider sm:tracking-[0.14em] text-stone-400">{label}</p>
      <p className="mt-1 text-xl sm:text-3xl font-light capitalize tabular-nums text-white">{value}</p>
      {sub && <p className="mt-1 text-xs text-stone-500">{sub}</p>}
    </div>
  );
}
