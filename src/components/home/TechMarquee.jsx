import { useReducedMotion } from "framer-motion";
import { technologies } from "../../data/home";

const half = Math.ceil(technologies.length / 2);
const ROWS = [
  { id: "top", tags: technologies.slice(0, half), reverse: false },
  { id: "bottom", tags: technologies.slice(half), reverse: true },
];

function Chips({ tags, copy }) {
  return tags.map((tag) => (
    <span key={`${copy}-${tag}`} className="surface whitespace-nowrap rounded border border-stone-700/70 px-4 py-2 font-mono text-sm text-stone-400">
      {tag}
    </span>
  ));
}

// Decorativa: las mismas tecnologías figuran en la sección de skills.
export default function TechMarquee() {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div className="flex flex-wrap justify-center gap-3 px-6" aria-hidden="true">
        <Chips tags={technologies} copy="static" />
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-hidden="true">
      {ROWS.map((row) => (
        <div key={row.id} className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <div className={`marquee-track flex w-max ${row.reverse ? "marquee-reverse" : ""}`}>
            {/* Dos mitades idénticas (con el mismo margen final) para que el ciclo no salte */}
            {["a", "b"].map((copy) => (
              <div key={copy} className="flex gap-3 pr-3">
                <Chips tags={row.tags} copy={`${copy}-1`} />
                <Chips tags={row.tags} copy={`${copy}-2`} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
