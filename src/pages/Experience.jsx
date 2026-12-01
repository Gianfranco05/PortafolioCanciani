import { FaBriefcase } from "react-icons/fa";
import PageShell from "../components/ui/PageShell";
import PageHeader from "../components/ui/PageHeader";
import StatsBand from "../components/ui/StatsBand";
import Reveal from "../components/ui/Reveal";
import Chips from "../components/ui/Chips";
import ContactCta from "../components/ui/ContactCta";
import NodeGraph from "../components/graphics/NodeGraph";
import { CELLS, EYEBROW, SECTION } from "../components/ui/styles";
import experience from "../data/experience";
import { experienceGraph } from "../data/graphs";
import useLang from "../i18n/useLang";
import tr from "../i18n/tr";
import useDocumentMeta from "../i18n/useDocumentMeta";

const TEXT = {
  es: {
    metaTitle: "Experiencia",
    metaDescription: "Experiencia de Gianfranco Canciani como tutor en la UTN y profesor de programación en el Instituto Celsius.",
    eyebrow: "Docencia",
    title: "Experiencia",
    subtitle: "Docencia y tutoría en programación, combinando la enseñanza con el desarrollo de software.",
    stats: { orgs: "instituciones", subjects: "tecnologías y materias", since: "dando clases desde" },
  },
  en: {
    metaTitle: "Experience",
    metaDescription: "Gianfranco Canciani's experience as a tutor at UTN and programming teacher at Instituto Celsius.",
    eyebrow: "Teaching",
    title: "Experience",
    subtitle: "Teaching and tutoring in programming, combining education with software development.",
    stats: { orgs: "institutions", subjects: "technologies and subjects", since: "teaching since" },
  },
};

// Cifras calculadas desde los datos; el año sale del período de cada rol.
const STATS = [
  { id: "orgs", value: experience.length },
  { id: "subjects", value: new Set(experience.flatMap((job) => job.tech.map((tag) => tr(tag, "es")))).size },
  { id: "since", value: Math.min(...experience.map((job) => Number(tr(job.period, "es").match(/\d{4}/)[0]))), still: true },
];

// Árbol decorativo con las tecnologías del rol (repite las etiquetas, por eso se oculta a lectores).
function Tree({ job, lang }) {
  return (
    <pre aria-hidden="true" className="whitespace-pre-wrap font-mono text-sm leading-8 text-stone-300">
      <span className="font-semibold text-white">{job.id}/</span>
      {job.tech.map((tag, i) => (
        <span key={tr(tag, "es")} className="block">
          <span className="text-stone-500">{i === job.tech.length - 1 ? "└── " : "├── "}</span>
          {tr(tag, lang)}
        </span>
      ))}
    </pre>
  );
}

export default function Experience() {
  const { lang } = useLang();
  const t = TEXT[lang];
  useDocumentMeta({ title: t.metaTitle, description: t.metaDescription });

  return (
    <PageShell>
      <PageHeader
        eyebrow={t.eyebrow}
        title={t.title}
        lead={t.subtitle}
        art={<NodeGraph {...experienceGraph} lang={lang} className="aspect-[4/3]" />}
      />

      <div className="mt-16">
        <StatsBand items={STATS.map((s) => ({ ...s, label: t.stats[s.id] }))} />
      </div>

      <div className={`${SECTION} relative`}>
        {/* Línea vertical del recorrido (alineada con el centro de los marcadores) */}
        <div aria-hidden="true" className="absolute left-[43px] top-0 bottom-0 hidden w-px bg-stone-700 sm:block" />
        <ol className="relative space-y-12">
          {experience.map((job, i) => {
            const flipped = i % 2 === 1;
            return (
              <li key={job.id}>
                <Reveal>
                  <div className="relative mb-4 flex items-center gap-4">
                    <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-stone-600 bg-stone-800 text-stone-300">
                      <FaBriefcase />
                    </span>
                    <p className="font-mono text-xs uppercase tracking-wider text-stone-400">{tr(job.period, lang)}</p>
                  </div>

                  <div className={`${CELLS} grid-cols-1 sm:ml-14 ${flipped ? "lg:grid-cols-[1fr_1.6fr]" : "lg:grid-cols-[1.6fr_1fr]"}`}>
                    <div className="surface min-w-0 p-6 lg:p-8">
                      <p className={`mb-3 ${EYEBROW}`}>{tr(job.org, lang)}</p>
                      <h2 className="text-3xl lg:text-4xl font-light leading-tight text-white">{tr(job.role, lang)}</h2>
                      <p className="mt-3 leading-relaxed text-stone-400">{tr(job.description, lang)}</p>
                      <Chips items={job.tech} lang={lang} className="mt-6" />
                    </div>
                    <div className={`flex min-w-0 items-center bg-stone-950 p-6 lg:p-8 ${flipped ? "lg:order-first" : ""}`}>
                      <Tree job={job} lang={lang} />
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>

      <div className={SECTION}>
        <ContactCta />
      </div>
    </PageShell>
  );
}
