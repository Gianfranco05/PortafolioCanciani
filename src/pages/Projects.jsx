import { useCallback, useMemo, useRef, useState } from "react";
import PageShell from "../components/ui/PageShell";
import PageHeader from "../components/ui/PageHeader";
import StatsBand from "../components/ui/StatsBand";
import ContactCta from "../components/ui/ContactCta";
import NodeGraph from "../components/graphics/NodeGraph";
import ProjectMarquee from "../components/projects/ProjectMarquee";
import ProjectDialog from "../components/projects/ProjectDialog";
import { CONTAINER, SECTION, toggleClass } from "../components/ui/styles";
import projects from "../data/projects";
import { projectsGraph } from "../data/graphs";
import useLang from "../i18n/useLang";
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
    rowLabel: "Proyectos",
    openProject: (name) => `Ver detalle de ${name}`,
    prev: "Proyecto anterior",
    next: "Proyecto siguiente",
    close: "Cerrar",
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
    rowLabel: "Projects",
    openProject: (name) => `View details of ${name}`,
    prev: "Previous project",
    next: "Next project",
    close: "Close",
    illustration: "illustration",
    cover: "cover",
    tryDemo: "Try demo",
    viewDemo: "View Demo",
    viewCode: "View Code",
    repoSoon: "Repo coming soon",
  },
};

// Tecnologías que se ofrecen como filtro (las más relevantes; el resto sigue visible en cada proyecto).
const FILTERS = ["Python", "Java", "Go", "React", "React Native", "TypeScript", "FastAPI", "Spring Boot", "PostgreSQL", "Docker"];

const STATS = [
  { id: "projects", value: projects.length },
  { id: "tech", value: new Set(projects.flatMap((p) => p.tech)).size },
  { id: "demos", value: projects.filter((p) => p.demoUrl).length },
  { id: "code", value: projects.filter((p) => p.repoUrl || p.repos).length },
];

export default function Projects() {
  const { lang } = useLang();
  const t = TEXT[lang];
  useDocumentMeta({ title: t.metaTitle, description: t.metaDescription });
  const [filter, setFilter] = useState(null);
  const visible = useMemo(
    () => (filter ? projects.filter((p) => p.tech.includes(filter)) : projects),
    [filter],
  );
  const [openId, setOpenId] = useState(null);
  const [origin, setOrigin] = useState(null);
  const rowRef = useRef(null);
  const openIndex = visible.findIndex((p) => p.id === openId);

  const open = useCallback((id, el) => {
    setOrigin(el.getBoundingClientRect());
    setOpenId(id);
  }, []);
  const close = useCallback(() => {
    const id = openId;
    setOpenId(null);
    // El foco vuelve a la tarjeta original (no a una copia del bucle).
    requestAnimationFrame(() => rowRef.current?.querySelector(`li:not([aria-hidden]) [data-pid="${id}"]`)?.focus());
  }, [openId]);
  const move = (dir) => {
    const next = visible[openIndex + dir];
    if (next) {
      setOrigin(null);
      setOpenId(next.id);
    }
  };
  const selectFilter = (tech) => {
    setFilter(tech);
    setOpenId(null);
  };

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
              onClick={() => selectFilter(tech)}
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
              <button type="button" onClick={() => selectFilter(null)} className="underline underline-offset-2 hover:text-stone-300">
                {t.clear}
              </button>
            </>
          )}
        </p>

        <div ref={rowRef} className="-mx-6 mt-10">
          {visible.length > 0 && (
            <ProjectMarquee
              projects={visible}
              lang={lang}
              paused={openId !== null}
              onOpen={open}
              openLabel={t.openProject}
              label={t.rowLabel}
            />
          )}
        </div>

        {visible.length === 0 && <p className="mt-10 text-center text-stone-500">{t.empty}</p>}
      </section>

      <div className={SECTION}>
        <ContactCta />
      </div>

      {openIndex >= 0 && (
        <ProjectDialog
          project={visible[openIndex]}
          index={openIndex}
          count={visible.length}
          origin={origin}
          lang={lang}
          t={t}
          onClose={close}
          onMove={move}
        />
      )}
    </PageShell>
  );
}
