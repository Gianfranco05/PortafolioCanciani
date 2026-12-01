import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi";
import Reveal from "./Reveal";
import SortBars from "./SortBars";
import labDemos from "../../data/lab";
import { handleSpotlightMove } from "../../lib/motion";
import tr from "../../i18n/tr";

const WIDE = ["facetrack", "algoritmos"];
const WAVE = Array.from({ length: 12 }, (_, i) => ({ id: `wave-${i}`, delay: `${-((i * 7) % 12) / 10}s` }));

// Gráfico decorativo de cada celda.
function DemoArt({ id }) {
  if (id === "facetrack") {
    return (
      <div className="h-full min-h-20 bg-[radial-gradient(var(--color-stone-600)_1px,transparent_1.5px)] bg-[length:14px_14px] [mask-image:radial-gradient(ellipse_30%_55%_at_50%_50%,#000_60%,transparent_100%)]" />
    );
  }
  if (id === "synctune") {
    return (
      <div className="flex h-full min-h-20 items-end gap-1">
        {WAVE.map((bar) => (
          <span key={bar.id} className="wave-bar h-full flex-1 bg-stone-600" style={{ animationDelay: bar.delay }} />
        ))}
      </div>
    );
  }
  if (id === "siem") {
    return <div className="radar-sweep mx-auto h-24 w-24 rounded-full border border-stone-700" />;
  }
  if (id === "algoritmos") return <SortBars />;
  return null;
}

export default function LabBento({ t, lang }) {
  return (
    <section>
      <Reveal className="text-center">
        <p className="mb-3 text-xs uppercase tracking-[0.14em] text-stone-400">Lab</p>
        <h2 className="text-3xl lg:text-5xl font-light text-white">{t.labTitle}</h2>
        <p className="mt-4 max-w-xl mx-auto text-stone-400">{t.labText}</p>
      </Reveal>

      <Reveal className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-px border border-stone-700/70 bg-stone-700/70">
        {labDemos
          .filter((demo) => demo.status === "available")
          .map((demo) => (
            <Link
              key={demo.id}
              to={demo.path}
              onMouseMove={handleSpotlightMove}
              className={`spotlight surface group flex min-h-60 flex-col p-6 ${WIDE.includes(demo.id) ? "lg:col-span-2" : ""}`}
            >
              <p className="mb-2 text-[11px] uppercase tracking-[0.14em] text-stone-400">{tr(demo.tagline, lang)}</p>
              <h3 className="text-xl font-semibold text-white">{tr(demo.name, lang)}</h3>
              <div className="my-4 flex flex-1 flex-col justify-end" aria-hidden="true">
                <DemoArt id={demo.id} />
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-stone-200 group-hover:text-white">
                {t.tryDemo}
                <HiOutlineArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
      </Reveal>

      <p className="mt-8 text-center">
        <Link to="/lab" className="text-sm text-stone-400 hover:text-white underline underline-offset-4 transition-colors">
          {t.labHow}
        </Link>
      </p>
    </section>
  );
}
