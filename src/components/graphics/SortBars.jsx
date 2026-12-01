import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

const START = [9, 4, 12, 2, 14, 7, 1, 11, 5, 13, 3, 10, 6, 8];
const INITIAL = { items: START, i: 0, swapped: false };

// Un paso de ordenamiento burbuja; al terminar de ordenar vuelve a empezar.
function bubbleStep({ items, i, swapped }) {
  if (i >= items.length - 1) {
    return swapped ? { items, i: 0, swapped: false } : INITIAL;
  }
  if (items[i] <= items[i + 1]) return { items, i: i + 1, swapped };
  const next = [...items];
  [next[i], next[i + 1]] = [next[i + 1], next[i]];
  return { items: next, i: i + 1, swapped: true };
}

// Miniatura animada del visualizador de algoritmos. Solo corre mientras está en pantalla.
export default function SortBars({ className = "h-24" }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  const [state, setState] = useState(INITIAL);

  useEffect(() => {
    if (!inView || reduce) return undefined;
    const timer = setInterval(() => setState(bubbleStep), 380);
    return () => clearInterval(timer);
  }, [inView, reduce]);

  const active = state.i > 0 ? state.items[state.i] : null;

  return (
    <div ref={ref} className={`relative w-full ${className}`}>
      {START.map((value) => (
        <span
          key={value}
          className={`absolute bottom-0 transition-[left] duration-300 ${value === active ? "bg-stone-200" : "bg-stone-600"}`}
          style={{
            left: `${(state.items.indexOf(value) / START.length) * 100}%`,
            width: `calc(${100 / START.length}% - 4px)`,
            height: `${(value / START.length) * 100}%`,
          }}
        />
      ))}
    </div>
  );
}
