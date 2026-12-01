import Reveal from "../ui/Reveal";
import { workSteps } from "../../data/home";
import { handleSpotlightMove } from "../../lib/motion";
import tr from "../../i18n/tr";

// Lemniscata que pasa por los pasos en orden.
const LOOP = "M300 110C380 20 540 20 540 110C540 200 380 200 300 110C220 20 60 20 60 110C60 200 220 200 300 110Z";

export default function WorkCycle({ t, lang }) {
  return (
    <section className="text-center">
      <Reveal>
        <p className="mb-3 text-xs uppercase tracking-[0.14em] text-stone-400">{t.methodEyebrow}</p>
        <h2 className="text-3xl lg:text-5xl font-light text-white">{t.methodTitle}</h2>
        <p className="mt-4 max-w-xl mx-auto text-stone-400">{t.methodText}</p>
      </Reveal>

      <Reveal className="relative my-8 max-w-3xl mx-auto aspect-[600/220]">
        <div aria-hidden="true">
          <svg viewBox="0 0 600 220" className="w-full h-full overflow-visible">
            <path d={LOOP} fill="none" strokeWidth="2" className="stroke-stone-700" />
            <path d={LOOP} fill="none" strokeWidth="3" strokeLinecap="round" pathLength="1000" className="loop-run stroke-stone-200" />
          </svg>
          {workSteps.map((step, i) => (
            <span
              key={step.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border border-stone-700 bg-stone-800 px-1.5 py-0.5 sm:px-3 sm:py-1.5 font-mono text-[10px] sm:text-xs text-stone-200"
              style={{ left: `${step.x}%`, top: `${step.y}%` }}
            >
              <span className="text-stone-400">{i + 1}</span> {tr(step.title, lang)}
            </span>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <ol className="grid grid-cols-1 lg:grid-cols-5 gap-px border border-stone-700/70 bg-stone-700/70 text-left">
          {workSteps.map((step, i) => (
            <li key={step.id} onMouseMove={handleSpotlightMove} className="spotlight surface p-6">
              <h3 className="text-lg font-semibold text-white">
                {i + 1} · {tr(step.title, lang)}
              </h3>
              <p className="mt-2 text-sm text-stone-400">{tr(step.text, lang)}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
