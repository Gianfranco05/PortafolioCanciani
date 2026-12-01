import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

// Cuenta de 0 al valor cuando entra en pantalla; los lectores de pantalla leen el valor final.
function CountUp({ value, still }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion() || still;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return undefined;
    const controls = animate(0, value, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate: (v) => setCurrent(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className="block text-5xl sm:text-7xl font-light leading-none tabular-nums text-white">
      <span aria-hidden="true">{reduce ? value : current}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}

const COLUMNS = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-4" };

// Franja de cifras. Cada item: { id, value, label, still } (still: sin conteo, por ejemplo un año).
export default function StatsBand({ items }) {
  const odd = items.length % 2 === 1;
  return (
    <section className="surface border-y border-stone-700/70">
      <div className={`max-w-6xl mx-auto grid grid-cols-2 ${COLUMNS[items.length]} gap-px bg-stone-700/70`}>
        {items.map((stat, i) => (
          <div key={stat.id} className={`surface px-4 py-8 text-center ${odd && i === items.length - 1 ? "col-span-2 sm:col-span-1" : ""}`}>
            <CountUp value={stat.value} still={stat.still} />
            <span className="mt-2 block text-sm text-stone-400">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
