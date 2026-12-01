import Reveal from "../ui/Reveal";
import { skillCards, softSkills, specialtyCards } from "../../data/home";
import { handleSpotlightMove } from "../../lib/motion";
import tr from "../../i18n/tr";

// Celdas unidas por líneas finas: el color de fondo de la grilla se ve en la separación de 1px.
const GRID = "grid gap-px border border-stone-700/70 bg-stone-700/70";

export default function SkillGrid({ t, lang }) {
  return (
    <section>
      <Reveal>
        <h2 className="mb-8 text-3xl lg:text-5xl font-light text-white">{t.specialties}</h2>
        <div className={`${GRID} grid-cols-1 sm:grid-cols-2`}>
          {specialtyCards.map(({ id, icon: Icon, title, text }) => (
            <div key={id} onMouseMove={handleSpotlightMove} className="spotlight surface p-8">
              <Icon className="mb-4 text-3xl text-stone-200" />
              <h3 className="text-xl font-semibold text-white">{tr(title, lang)}</h3>
              <p className="mt-2 text-sm text-stone-400">{tr(text, lang)}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-16 sm:mt-24">
        <h2 className="mb-6 text-3xl lg:text-5xl font-light text-white">{t.skills}</h2>
        <h3 className="ui-label mb-3 text-xs font-normal uppercase tracking-[0.14em] text-stone-400">{t.techSkills}</h3>
        <div className={`${GRID} grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`}>
          {skillCards.map(({ id, icon: Icon, title, tags }) => (
            <div key={id} onMouseMove={handleSpotlightMove} className="spotlight surface p-6">
              <h4 className="flex items-center gap-2 font-semibold text-white">
                <Icon className="text-stone-300" />
                {tr(title, lang)}
              </h4>
              <ul className="mt-4 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <li key={tr(tag, "es")} className="rounded border border-stone-700/70 px-2.5 py-1 font-mono text-xs text-stone-400">
                    {tr(tag, lang)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-8">
        <h3 className="ui-label mb-3 text-xs font-normal uppercase tracking-[0.14em] text-stone-400">{t.softSkills}</h3>
        <div className={`${GRID} grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`}>
          {softSkills.map(({ id, icon: Icon, title, text }) => (
            <div key={id} onMouseMove={handleSpotlightMove} className="spotlight surface p-6">
              <Icon className="mb-4 text-3xl text-stone-300" />
              <h4 className="font-semibold text-white">{tr(title, lang)}</h4>
              <p className="mt-2 text-sm text-stone-400">{tr(text, lang)}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
