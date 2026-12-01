import { Link, useLocation } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { motion, useReducedMotion } from "framer-motion";
import PageShell from "../components/ui/PageShell";
import NodeGraph from "../components/graphics/NodeGraph";
import { BTN_PRIMARY, CONTAINER, EYEBROW } from "../components/ui/styles";
import { notFoundGraph } from "../data/graphs";
import { EASE } from "../lib/motion";
import useLang from "../i18n/useLang";
import useDocumentMeta from "../i18n/useDocumentMeta";

const TEXT = {
  es: {
    metaTitle: "Página no encontrada",
    metaDescription: "La página que buscás no existe o fue movida.",
    title: "Página no encontrada",
    text: "La página que buscas no existe o fue movida. Revisá la URL o volvé al inicio.",
    back: "Volver al Inicio",
  },
  en: {
    metaTitle: "Page not found",
    metaDescription: "The page you are looking for does not exist or has been moved.",
    title: "Page not found",
    text: "The page you are looking for does not exist or has been moved. Check the URL or go back home.",
    back: "Back to Home",
  },
};

export default function NotFound() {
  const reduce = useReducedMotion();
  const { pathname } = useLocation();
  const { lang } = useLang();
  const t = TEXT[lang];
  useDocumentMeta({ title: t.metaTitle, description: t.metaDescription });

  const enter = reduce
    ? {}
    : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, ease: EASE } };

  return (
    <PageShell>
      <motion.div {...enter} className={`${CONTAINER} text-center`}>
        <NodeGraph {...notFoundGraph} lang={lang} className="mb-8 aspect-[4/3] sm:aspect-[16/7] sm:max-w-[640px]!" />
        <p className={`mb-3 ${EYEBROW}`}>Error 404</p>
        <h1 className="text-4xl lg:text-6xl font-light leading-tight tracking-tight text-white">{t.title}</h1>
        <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-stone-400">{t.text}</p>
        {/* Línea de terminal: colores fijos en ambos temas, como la terminal escondida */}
        <p className="mx-auto mt-6 inline-block max-w-full break-all rounded border border-[#1f3d27] bg-[#0a0e0b] px-4 py-3 text-left font-mono text-[13px] text-[#9be7a8]">
          GET {pathname} → <span className="text-[#f87171]">404</span>
        </p>
        <div className="mt-8">
          <Link to="/" className={BTN_PRIMARY}>
            <FaHome />
            {t.back}
          </Link>
        </div>
      </motion.div>
    </PageShell>
  );
}
