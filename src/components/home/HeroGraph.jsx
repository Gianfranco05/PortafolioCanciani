import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { graphNodes } from "../../data/home";
import { EASE } from "../../lib/motion";

// Grafo de tecnologías alrededor de la foto, que gira como una moneda (easter egg).
export default function HeroGraph({ t }) {
  const reduce = useReducedMotion();
  const [flipped, setFlipped] = useState(false);
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const flip = () => {
    setFlipped((f) => !f);
    setShowHint(false);
  };

  return (
    <div>
      <div className="relative w-full max-w-[540px] mx-auto aspect-square">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
          <g className="stroke-stone-700">
            {graphNodes.map((node) => (
              <path key={node.id} d={node.path} fill="none" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            ))}
          </g>
          <g className="graph-flow stroke-stone-300">
            {graphNodes
              .filter((node) => node.flowDelay)
              .map((node) => (
                <path
                  key={node.id}
                  d={node.path}
                  fill="none"
                  strokeWidth="2"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  style={{ animationDelay: node.flowDelay }}
                />
              ))}
          </g>
        </svg>

        <div aria-hidden="true">
          {graphNodes.map((node) => (
            <span
              key={node.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border border-stone-700 bg-stone-800 px-2 py-1 sm:px-3 sm:py-1.5 font-mono text-[11px] sm:text-xs text-stone-200 shadow-xl shadow-black/30"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              {node.label}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={flip}
          className="absolute left-1/2 top-1/2 w-[30%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer [perspective:1200px]"
          aria-label={flipped ? t.coinBack : t.coinFront}
        >
          <motion.div
            className="relative w-full h-full [transform-style:preserve-3d]"
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={reduce ? { duration: 0 } : { duration: 0.8, ease: EASE }}
          >
            {/* Cara: foto */}
            <img
              src="/images/foto-perfil.jpg"
              alt={t.photoAlt}
              className="absolute inset-0 w-full h-full object-cover rounded-full border-4 border-stone-800 shadow-2xl [backface-visibility:hidden]"
            />

            {/* Cruz: moneda */}
            <div
              className="absolute inset-0 rounded-full border-4 border-stone-800 shadow-2xl flex items-center justify-center [backface-visibility:hidden] [transform:rotateY(180deg)]"
              style={{ background: "radial-gradient(circle at 32% 28%, #f3f0e8, #cfc9b8 40%, #a9a290 72%, #85806f 100%)" }}
            >
              <div className="absolute inset-[6%] rounded-full border border-dashed border-black/20" />
              <div className="relative flex flex-col items-center text-[#1c1917]">
                <span className="text-[6px] sm:text-[9px] font-semibold tracking-[0.2em]">GIANFRANCO</span>
                <span className="text-2xl sm:text-4xl font-extrabold leading-none">GC</span>
                <span className="text-[5px] sm:text-[8px] font-medium tracking-[0.2em]">FULL STACK DEV</span>
              </div>
            </div>
          </motion.div>
        </button>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: showHint ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        className="mt-3 text-center text-xs text-stone-500 pointer-events-none"
      >
        {t.coinHint}
      </motion.p>
    </div>
  );
}
