import { Link } from "react-router-dom";
import { LuArrowLeft } from "react-icons/lu";
import { motion, useReducedMotion } from "framer-motion";
import PageShell from "../ui/PageShell";
import { CONTAINER, EYEBROW } from "../ui/styles";
import labDemos from "../../data/lab";
import { EASE } from "../../lib/motion";
import useLang from "../../i18n/useLang";
import tr from "../../i18n/tr";

// Estructura común de las demos: volver, encabezado, pasos opcionales, nota y contenido.
export default function DemoLayout({ demoId, back, title, suffix, intro, flow, noteIcon: NoteIcon, note, children }) {
  const { lang } = useLang();
  const reduce = useReducedMotion();
  const demo = labDemos.find((d) => d.id === demoId);
  const enter = reduce
    ? {}
    : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: EASE } };

  return (
    <PageShell>
      <div className={CONTAINER}>
        <motion.header {...enter}>
          <Link to="/lab" className="mb-8 inline-flex items-center gap-2 text-sm text-stone-400 hover:text-white transition-colors">
            <LuArrowLeft className="text-xs" /> {back}
          </Link>
          <p className={`mb-3 ${EYEBROW}`}>Lab · {tr(demo.tagline, lang)}</p>
          <h1 className="text-4xl lg:text-6xl font-light leading-tight tracking-tight text-white">
            {title} <span className="text-stone-500">{suffix}</span>
          </h1>
          <p className="mt-4 max-w-3xl text-base lg:text-lg leading-relaxed text-stone-400">{intro}</p>
        </motion.header>

        {flow && <div className="mt-8">{flow}</div>}

        <div className={`surface flex items-start gap-3 border border-stone-700/70 border-l-2 border-l-stone-300 px-5 py-4 text-sm text-stone-400 ${flow ? "mt-4" : "mt-8"}`}>
          <NoteIcon className="mt-0.5 shrink-0" />
          <p>{note}</p>
        </div>

        {children}
      </div>
    </PageShell>
  );
}
