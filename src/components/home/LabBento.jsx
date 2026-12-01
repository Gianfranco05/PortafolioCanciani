import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi";
import Reveal from "../ui/Reveal";
import DemoArt from "../graphics/DemoArt";
import labDemos from "../../data/lab";
import { handleSpotlightMove } from "../../lib/motion";
import tr from "../../i18n/tr";

const WIDE = ["facetrack", "algoritmos"];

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
