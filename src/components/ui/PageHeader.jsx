import { motion, useReducedMotion } from "framer-motion";
import { CONTAINER, EYEBROW } from "./styles";
import { EASE } from "../../lib/motion";

// Encabezado de página: sobretítulo, título, bajada y un gráfico opcional al costado.
export default function PageHeader({ eyebrow, title, lead, art }) {
  const reduce = useReducedMotion();
  const enter = (delay = 0) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } };

  return (
    <header className={`${CONTAINER} grid grid-cols-1 gap-8 lg:gap-12 items-center ${art ? "lg:grid-cols-2 lg:pt-6" : ""}`}>
      <motion.div {...enter()} className="min-w-0">
        <p className={`mb-3 ${EYEBROW}`}>{eyebrow}</p>
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-light leading-tight tracking-tight text-white">{title}</h1>
        <p className="mt-4 max-w-xl text-base lg:text-lg leading-relaxed text-stone-400">{lead}</p>
      </motion.div>
      {art && (
        <motion.div {...enter(0.15)} className="min-w-0" aria-hidden="true">
          {art}
        </motion.div>
      )}
    </header>
  );
}
