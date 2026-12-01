import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi";
import Reveal from "../ui/Reveal";
import FaceMock from "../graphics/FaceMock";
import SyncTuneMock from "../graphics/SyncTuneMock";
import SiemMock from "../graphics/SiemMock";
import { featuredProjects } from "../../data/home";
import projects from "../../data/projects";
import tr from "../../i18n/tr";

const MOCKS = { face: FaceMock, synctune: SyncTuneMock, siem: SiemMock };

export default function FeatureProjects({ t, lang }) {
  return (
    <section className="space-y-16 sm:space-y-24">
      {featuredProjects.map((project, index) => {
        const Mock = MOCKS[project.mock];
        return (
          <Reveal key={project.id} className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className={`min-w-0 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
              <p className="mb-3 text-xs uppercase tracking-[0.14em] text-stone-400">{tr(project.eyebrow, lang)}</p>
              <h2 className="text-3xl lg:text-4xl font-light leading-tight text-white">{tr(project.name, lang)}</h2>
              <p className="mt-4 leading-relaxed text-stone-400">{tr(project.summary, lang)}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.chips.map((chip) => (
                  <li key={chip} className="surface rounded border border-stone-700/70 px-2.5 py-1 font-mono text-xs text-stone-400">{chip}</li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Link
                  to={project.demoUrl}
                  className="btn-shine group inline-flex items-center justify-center gap-2 rounded bg-stone-100 hover:bg-white px-5 py-3 text-sm font-semibold text-stone-950 transition-colors"
                >
                  {t.tryDemo}
                  <HiOutlineArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded border border-stone-600 hover:border-stone-300 px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  {t.viewCode}
                </a>
              </div>
            </div>
            <div className="min-w-0">
              <Mock lang={lang} badge={t.illustration} />
            </div>
          </Reveal>
        );
      })}
      <p className="text-center">
        <Link to="/projects" className="text-sm text-stone-400 hover:text-white underline underline-offset-4 transition-colors">
          {t.allProjects(projects.length)} →
        </Link>
      </p>
    </section>
  );
}
