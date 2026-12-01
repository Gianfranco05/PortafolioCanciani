import { motion, useReducedMotion } from "framer-motion";
import MockFrame from "../ui/MockFrame";
import { catalog } from "../../data/synctuneCatalog";
import { cleanTitle, confidenceLevel, scoreCandidate } from "../../lib/synctuneMatcher";
import { EASE } from "../../lib/motion";

const TEXT = {
  es: { title: "Buscar coincidencia", clean: "limpio", levels: { alta: "alta", media: "media", baja: "baja" } },
  en: { title: "Find a match", clean: "cleaned", levels: { alta: "high", media: "medium", baja: "low" } },
};

const COLORS = { alta: "text-green-400", media: "text-amber-400", baja: "text-red-400" };

// Puntajes reales: el matcher del Lab aplicado a un título de ejemplo sobre el catálogo de ejemplo.
const VIDEO = { title: "Soda Stereo - De Música Ligera (En Vivo) [HD]", durationMs: 244000 };
const MATCHES = catalog
  .map((track) => ({ track, score: scoreCandidate(VIDEO.title, VIDEO.durationMs, track).total }))
  .sort((a, b) => b.score - a.score)
  .slice(0, 3);

export default function SyncTuneMock({ lang, badge }) {
  const t = TEXT[lang];
  const reduce = useReducedMotion();

  return (
    <MockFrame title={t.title} badge={badge}>
      <p className="break-words rounded border border-stone-700/70 bg-stone-950 px-3 py-2 font-mono text-xs text-stone-200">{VIDEO.title}</p>
      <p className="mt-2 break-words rounded border border-dashed border-stone-700/70 px-3 py-2 font-mono text-xs text-stone-400">
        {t.clean} → {cleanTitle(VIDEO.title)}
      </p>
      <ul className="mt-3 space-y-3 text-sm">
        {MATCHES.map(({ track, score }) => {
          const level = confidenceLevel(score);
          return (
            <li key={track.id}>
              <div className={`flex flex-wrap justify-between gap-x-3 ${COLORS[level]}`}>
                <span className="text-stone-200">{track.name}</span>
                <span className="tabular-nums">
                  {t.levels[level]} · {score.toLocaleString(lang)}
                </span>
              </div>
              <div className={`mt-1 h-[3px] bg-stone-700/70 ${COLORS[level]}`}>
                <motion.div
                  className="h-full bg-current"
                  initial={reduce ? false : { width: 0 }}
                  whileInView={{ width: `${score}%` }}
                  viewport={{ once: true }}
                  transition={reduce ? { duration: 0 } : { duration: 1.2, delay: 0.3, ease: EASE }}
                  style={reduce ? { width: `${score}%` } : undefined}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </MockFrame>
  );
}
