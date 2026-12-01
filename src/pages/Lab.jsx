import { Link } from "react-router-dom";
import { LuPlay, LuClock } from "react-icons/lu";
import PageShell from "../components/ui/PageShell";
import PageHeader from "../components/ui/PageHeader";
import StatsBand from "../components/ui/StatsBand";
import Reveal from "../components/ui/Reveal";
import Chips from "../components/ui/Chips";
import MockFrame from "../components/ui/MockFrame";
import ContactCta from "../components/ui/ContactCta";
import SortBars from "../components/graphics/SortBars";
import DemoArt from "../components/graphics/DemoArt";
import { BTN_PRIMARY, CELLS, CONTAINER, EYEBROW, SECTION } from "../components/ui/styles";
import labDemos from "../data/lab";
import { handleSpotlightMove } from "../lib/motion";
import useLang from "../i18n/useLang";
import tr from "../i18n/tr";
import useDocumentMeta from "../i18n/useDocumentMeta";

const TEXT = {
  es: {
    metaTitle: "Lab — Demos interactivas",
    metaDescription: "Probá en tu navegador demos de mis proyectos: reconocimiento facial, matching de YouTube a Spotify y detección de anomalías en logs.",
    title: "Probá mis proyectos",
    subtitle: "Demos interactivas que corren directo en tu navegador. Cada una aclara qué parte es real y qué parte es una versión simplificada del proyecto completo.",
    stats: { demos: "demos interactivas", techniques: "técnicas aplicadas" },
    artTitle: "burbuja.js",
    artBadge: "en vivo",
    tryDemo: "Probar demo",
    soon: "Próximamente",
  },
  en: {
    metaTitle: "Lab — Interactive demos",
    metaDescription: "Try demos of my projects in your browser: face recognition, YouTube-to-Spotify matching and log anomaly detection.",
    title: "Try my projects",
    subtitle: "Interactive demos that run right in your browser. Each one states which part is real and which part is a simplified version of the full project.",
    stats: { demos: "interactive demos", techniques: "techniques used" },
    artTitle: "bubble.js",
    artBadge: "live",
    tryDemo: "Try demo",
    soon: "Coming soon",
  },
};

const WIDE = ["facetrack", "algoritmos"];

const STATS = [
  { id: "demos", value: labDemos.filter((demo) => demo.status === "available").length },
  { id: "techniques", value: new Set(labDemos.flatMap((demo) => demo.tech.map((tag) => tr(tag, "es")))).size },
];

function DemoCell({ demo, lang, t }) {
  const available = demo.status === "available";
  const Cell = available ? Link : "div";

  return (
    <Cell
      {...(available ? { to: demo.path, onMouseMove: handleSpotlightMove } : {})}
      className={`surface group flex min-w-0 flex-col p-6 lg:p-8 ${available ? "spotlight" : ""} ${WIDE.includes(demo.id) ? "lg:col-span-2" : ""}`}
    >
      <p className={`mb-2 ${EYEBROW}`}>{tr(demo.tagline, lang)}</p>
      <h2 className={`text-2xl font-semibold ${available ? "text-white" : "text-stone-400"}`}>{tr(demo.name, lang)}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-400">{tr(demo.description, lang)}</p>
      <div className="my-4 flex min-h-28 flex-1 flex-col justify-end" aria-hidden="true">
        <DemoArt id={demo.id} />
      </div>
      <Chips items={demo.tech} lang={lang} />
      {available ? (
        <span className={`mt-4 self-start ${BTN_PRIMARY}`}>
          <LuPlay className="text-xs" /> {t.tryDemo}
        </span>
      ) : (
        <span className="mt-4 inline-flex items-center gap-2 self-start rounded border border-stone-700 px-5 py-3 text-sm font-semibold text-stone-500">
          <LuClock className="text-xs" /> {t.soon}
        </span>
      )}
    </Cell>
  );
}

export default function Lab() {
  const { lang } = useLang();
  const t = TEXT[lang];
  useDocumentMeta({ title: t.metaTitle, description: t.metaDescription });

  return (
    <PageShell>
      <PageHeader
        eyebrow="Lab"
        title={t.title}
        lead={t.subtitle}
        art={
          <div className="mx-auto w-full max-w-[540px]">
            <MockFrame title={t.artTitle} badge={t.artBadge}>
              <SortBars className="h-56" />
            </MockFrame>
          </div>
        }
      />

      <div className="mt-16">
        <StatsBand items={STATS.map((s) => ({ ...s, label: t.stats[s.id] }))} />
      </div>

      <section className={`${CONTAINER} mt-16`}>
        <Reveal className={`${CELLS} grid-cols-1 lg:grid-cols-3`}>
          {labDemos.map((demo) => (
            <DemoCell key={demo.id} demo={demo} lang={lang} t={t} />
          ))}
        </Reveal>
      </section>

      <div className={SECTION}>
        <ContactCta />
      </div>
    </PageShell>
  );
}
