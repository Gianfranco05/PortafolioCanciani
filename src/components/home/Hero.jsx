import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FaDownload } from "react-icons/fa";
import { HiOutlineArrowRight } from "react-icons/hi";
import HeroGraph from "./HeroGraph";
import { OPEN_TERMINAL_EVENT } from "../TerminalHost";
import { CV_PATH, socialLinks } from "../../data/home";
import { EASE } from "../../lib/motion";

// Bloque que imita la terminal escondida (colores fijos en ambos temas, como la real).
function TerminalCard({ t }) {
  return (
    <div className="rounded-lg border border-[#1f3d27] bg-[#0a0e0b] font-mono text-[13px] leading-relaxed text-[#9be7a8] text-left shadow-xl shadow-black/30">
      <div className="flex justify-between gap-3 border-b border-[#1f3d27] px-3 py-2 text-[#7fb08a]">
        <span>{t.terminalTitle}</span>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event(OPEN_TERMINAL_EVENT))}
          className="hover:text-[#9be7a8] transition-colors cursor-pointer"
        >
          {t.terminalOpen} →
        </button>
      </div>
      <div className="p-3">
        <p><span className="text-[#5f8f6a]">$</span> whoami</p>
        <p>{t.terminalWhoami}</p>
        <p><span className="text-[#5f8f6a]">$</span> stack</p>
        <p>Python (FastAPI) · Java (Spring Boot) · React · TypeScript</p>
        <p>
          <span className="text-[#5f8f6a]">$</span> help<span className="terminal-cursor" aria-hidden="true">▍</span>
        </p>
      </div>
    </div>
  );
}

export default function Hero({ t }) {
  const reduce = useReducedMotion();
  const enter = (delay = 0) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } };

  return (
    <header className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-x-12 gap-y-8">
      <motion.div {...enter()} className="min-w-0 text-center lg:text-left lg:col-start-1 lg:row-start-1 lg:self-end">
        <span className="inline-block rounded border border-stone-700 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-stone-200">
          {t.badge}
        </span>
        <h1 className="my-6 text-5xl lg:text-7xl font-light leading-tight tracking-tight text-white">
          {t.hello} <span className="font-bold">Gianfranco</span>
        </h1>
        <p className="text-base lg:text-lg leading-relaxed text-stone-400">{t.intro}</p>

        <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3">
          <Link
            to="/projects"
            className="btn-shine group inline-flex items-center justify-center gap-2 rounded bg-stone-100 hover:bg-white px-5 py-3 text-sm font-semibold text-stone-950 transition-colors"
          >
            {t.exploreProjects}
            <HiOutlineArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href={CV_PATH}
            download
            className="inline-flex items-center justify-center gap-2 rounded border border-stone-600 hover:border-stone-300 px-5 py-3 text-sm font-semibold text-white transition-colors"
          >
            <FaDownload className="w-3.5 h-3.5" />
            {t.downloadCv}
          </a>
          <div className="flex justify-center gap-2">
            {socialLinks.map(({ href, icon: Icon, hoverClass, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex h-11 w-11 items-center justify-center rounded border border-stone-600 hover:border-stone-300 text-stone-300 transition-colors ${hoverClass}`}
                aria-label={label}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div {...enter(0.15)} className="min-w-0 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center">
        <HeroGraph t={t} />
      </motion.div>

      <motion.div {...enter(0.25)} className="min-w-0 lg:col-start-1 lg:row-start-2 lg:self-start">
        <TerminalCard t={t} />
      </motion.div>
    </header>
  );
}
