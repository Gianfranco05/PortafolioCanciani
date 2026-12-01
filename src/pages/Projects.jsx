import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaExternalLinkAlt, FaPlay } from "react-icons/fa";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import PageShell from "../components/ui/PageShell";
import PageHeader from "../components/ui/PageHeader";
import StatsBand from "../components/ui/StatsBand";
import Reveal from "../components/ui/Reveal";
import Chips from "../components/ui/Chips";
import MockFrame from "../components/ui/MockFrame";
import ContactCta from "../components/ui/ContactCta";
import NodeGraph from "../components/graphics/NodeGraph";
import FaceMock from "../components/graphics/FaceMock";
import SyncTuneMock from "../components/graphics/SyncTuneMock";
import SiemMock from "../components/graphics/SiemMock";
import { BTN_PRIMARY, BTN_SECONDARY, CONTAINER, EYEBROW, SECTION, toggleClass } from "../components/ui/styles";
import projects from "../data/projects";
import { projectsGraph } from "../data/graphs";
import useLang from "../i18n/useLang";
import tr from "../i18n/tr";
import useDocumentMeta from "../i18n/useDocumentMeta";

const TEXT = {
  es: {
    metaTitle: "Proyectos",
    metaDescription: "Proyectos de Gianfranco Canciani: reconocimiento facial, SyncTune (YouTube a Spotify), SIEM con machine learning y ecommerce con Java y FastAPI.",
    eyebrow: "Código y producto",
    title: "Proyectos Destacados",
    subtitle: "Una selección de mis trabajos recientes enfocados en automatización, APIs, machine learning y desarrollo backend.",
    stats: { projects: "proyectos", tech: "tecnologías", demos: "con demo en vivo", code: "con código público" },
    filterLabel: "Filtrar por tecnología",
    all: "Todos",
    count: (n, total) => `${n} de ${total} proyectos`,
    clear: "Quitar filtro",
    empty: "Ningún proyecto usa esa tecnología.",
    captureOf: (name) => `Portada de ${name}`,
    illustration: "ilustración",
    cover: "portada",
    tryDemo: "Probar demo",
    viewDemo: "Ver Demo",
    viewCode: "Ver Código",
    repoSoon: "Repo próximamente",
  },
  en: {
    metaTitle: "Projects",
    metaDescription: "Projects by Gianfranco Canciani: face recognition, SyncTune (YouTube to Spotify), an ML-powered SIEM and Java/FastAPI e-commerce platforms.",
    eyebrow: "Code and product",
    title: "Featured Projects",
    subtitle: "A selection of my recent work focused on automation, APIs, machine learning and backend development.",
    stats: { projects: "projects", tech: "technologies", demos: "with a live demo", code: "with public code" },
    filterLabel: "Filter by technology",
    all: "All",
    count: (n, total) => `${n} of ${total} projects`,
    clear: "Clear filter",
    empty: "No project uses that technology.",
    captureOf: (name) => `Cover of ${name}`,
    illustration: "illustration",
    cover: "cover",
    tryDemo: "Try demo",
    viewDemo: "View Demo",
    viewCode: "View Code",
    repoSoon: "Repo coming soon",
  },
};

// Tecnologías que se ofrecen como filtro (las más relevantes; el resto sigue visible en cada proyecto).
const FILTERS = ["Python", "Java", "React", "React Native", "TypeScript", "FastAPI", "Spring Boot", "PostgreSQL", "Docker"];

// Proyectos con maqueta propia; el resto muestra su portada.
const MOCKS = { "detector-rostros": FaceMock, synctune: SyncTuneMock, "siem-ml": SiemMock };

const STATS = [
  { id: "projects", value: projects.length },
  { id: "tech", value: new Set(projects.flatMap((p) => p.tech)).size },
  { id: "demos", value: projects.filter((p) => p.demoUrl).length },
  { id: "code", value: projects.filter((p) => p.repoUrl || p.repos).length },
];

function Actions({ project, t }) {
  const { demoUrl, repos, repoUrl } = project;
  const external = { target: "_blank", rel: "noopener noreferrer" };

  return (
    <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap gap-3">
      {demoUrl?.startsWith("/") && (
        <Link to={demoUrl} className={BTN_PRIMARY}>
          <FaPlay className="text-xs" /> {t.tryDemo}
        </Link>
      )}
      {demoUrl && !demoUrl.startsWith("/") && (
        <a href={demoUrl} {...external} className={BTN_PRIMARY}>
          <FaExternalLinkAlt className="text-xs" /> {t.viewDemo}
        </a>
      )}
      {repos ? (
        repos.map((repo) => (
          <a key={repo.url} href={repo.url} {...external} className={BTN_SECONDARY}>
            <FaGithub /> {repo.label}
          </a>
        ))
      ) : repoUrl ? (
        <a href={repoUrl} {...external} className={BTN_SECONDARY}>
          <FaGithub /> {t.viewCode}
        </a>
      ) : (
        <span className="inline-flex cursor-default items-center justify-center gap-2 rounded border border-stone-700 px-5 py-3 text-sm font-semibold text-stone-500">
          <FaGithub /> {t.repoSoon}
        </span>
      )}
    </div>
  );
}

function Visual({ project, lang, t }) {
  const Mock = MOCKS[project.id];
  if (Mock) return <Mock lang={lang} badge={t.illustration} />;
  return (
    <MockFrame title={project.id} badge={t.cover} decorative={false} flush>
      <img
        src={project.image}
        alt={t.captureOf(tr(project.name, lang))}
        loading="lazy"
        className="block w-full aspect-[16/10] object-cover"
      />
    </MockFrame>
  );
}

export default function Projects() {
  const reduce = useReducedMotion();
  const { lang } = useLang();
  const t = TEXT[lang];
  useDocumentMeta({ title: t.metaTitle, description: t.metaDescription });
  const [filter, setFilter] = useState(null);
  const visible = useMemo(
    () => (filter ? projects.filter((p) => p.tech.includes(filter)) : projects),
    [filter],
  );
  const total = String(projects.length).padStart(2, "0");

  return (
    <PageShell>
      <PageHeader
        eyebrow={t.eyebrow}
        title={t.title}
        lead={t.subtitle}
        art={<NodeGraph {...projectsGraph} lang={lang} />}
      />

      <div className="mt-16">
        <StatsBand items={STATS.map((s) => ({ ...s, label: t.stats[s.id] }))} />
      </div>

      <section className={`${CONTAINER} mt-16`}>
        {/* Filtro por tecnología */}
        <div role="group" aria-label={t.filterLabel} className="flex flex-wrap justify-center gap-2">
          {[null, ...FILTERS].map((tech) => (
            <button
              key={tech ?? "all"}
              type="button"
              onClick={() => setFilter(tech)}
              aria-pressed={filter === tech}
              className={toggleClass(filter === tech)}
            >
              {tech ?? t.all}
            </button>
          ))}
        </div>
        <p className="mt-3 min-h-5 text-center text-xs text-stone-500" aria-live="polite">
          {filter && (
            <>
              {t.count(visible.length, projects.length)} ·{" "}
              <button type="button" onClick={() => setFilter(null)} className="underline underline-offset-2 hover:text-stone-300">
                {t.clear}
              </button>
            </>
          )}
        </p>

        <div className="relative mt-12 space-y-20">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, i) => (
              <motion.article
                key={project.id}
                layout={reduce ? false : "position"}
                exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35 }}
              >
                <Reveal className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                  <div className={`min-w-0 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                    <p className={`mb-3 ${EYEBROW}`}>
                      {String(projects.indexOf(project) + 1).padStart(2, "0")} / {total}
                    </p>
                    <h2 className="text-3xl lg:text-4xl font-light leading-tight text-white">{tr(project.name, lang)}</h2>
                    <p className="mt-4 leading-relaxed text-stone-400">{tr(project.description, lang)}</p>
                    <Chips items={project.tech} lang={lang} className="mt-4" />
                    <Actions project={project} t={t} />
                  </div>
                  <div className="min-w-0">
                    <Visual project={project} lang={lang} t={t} />
                  </div>
                </Reveal>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {visible.length === 0 && <p className="mt-10 text-center text-stone-500">{t.empty}</p>}
      </section>

      <div className={SECTION}>
        <ContactCta />
      </div>
    </PageShell>
  );
}
