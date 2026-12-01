import { motion, useReducedMotion } from "framer-motion";
import MockFrame from "../ui/MockFrame";
import { EASE } from "../../lib/motion";

const TEXT = {
  es: { title: "Ventana de eventos", alert: "alerta", rules: ["RU-1 · Fuerza bruta SSH", "RU-6 · Movimiento lateral"] },
  en: { title: "Event window", alert: "alert", rules: ["RU-1 · SSH brute force", "RU-6 · Lateral movement"] },
};

const ANOMALIES = [12, 13, 27];
const BARS = Array.from({ length: 36 }, (_, i) => {
  const hit = ANOMALIES.includes(i);
  return { id: `bar-${i}`, hit, height: hit ? 85 + (i % 3) * 5 : 18 + ((i * 17) % 34), delay: i * 0.018 };
});

export default function SiemMock({ lang, badge }) {
  const t = TEXT[lang];
  const reduce = useReducedMotion();

  return (
    <MockFrame title={t.title} badge={badge}>
      <motion.div
        className="flex h-20 items-end gap-[3px]"
        initial={reduce ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true }}
      >
        {BARS.map((bar) => (
          <motion.span
            key={bar.id}
            className={`flex-1 origin-bottom ${bar.hit ? "bg-red-400" : "bg-stone-600"}`}
            style={{ height: `${bar.height}%` }}
            variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1 } }}
            transition={{ duration: 0.8, delay: bar.delay, ease: EASE }}
          />
        ))}
      </motion.div>
      {/* Líneas de log de ejemplo (IP de documentación) */}
      <div className="mt-3 break-words rounded bg-stone-950 p-3 font-mono text-[11px] leading-relaxed text-stone-400">
        <p>Accepted password for operador from 192.168.1.24</p>
        <p className="text-red-400">Failed password for root from 203.0.113.47</p>
        <p>CRON: (root) CMD (/usr/local/bin/backup.sh)</p>
      </div>
      <ul className="mt-3 space-y-2 text-sm text-stone-200">
        {t.rules.map((rule) => (
          <li key={rule} className="flex justify-between gap-3"><span>{rule}</span><span className="text-red-400">{t.alert}</span></li>
        ))}
      </ul>
    </MockFrame>
  );
}
