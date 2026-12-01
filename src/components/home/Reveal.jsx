import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../../lib/motion";

// Entrada al hacer scroll. Con "reducir movimiento" el contenido aparece directo.
export default function Reveal({ children, className, delay = 0 }) {
  const reduce = useReducedMotion();
  const animation = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.7, delay, ease: EASE },
      };

  return (
    <motion.div {...animation} className={className}>
      {children}
    </motion.div>
  );
}
