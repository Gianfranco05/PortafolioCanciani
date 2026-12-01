import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { stats } from "../../data/home";

// Cuenta de 0 al valor cuando entra en pantalla; los lectores de pantalla leen el valor final.
function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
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

export default function StatsBand({ t }) {
  return (
    <section className="surface border-y border-stone-700/70">
      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-px bg-stone-700/70">
        {stats.map((stat) => (
          <div key={stat.id} className="surface px-4 py-8 text-center">
            <CountUp value={stat.value} />
            <span className="mt-2 block text-sm text-stone-400">{t[stat.labelKey]}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
