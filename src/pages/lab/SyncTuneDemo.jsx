import { useMemo, useState } from 'react';
import { LuInfo, LuYoutube, LuMusic, LuArrowRight } from 'react-icons/lu';
import DemoLayout from '../../components/lab/DemoLayout';
import FlowStrip from '../../components/graphics/FlowStrip';
import Window from '../../components/ui/Window';
import { CELLS, CHIP, EYEBROW, inputClass, toggleClass } from '../../components/ui/styles';
import { catalog, examples } from '../../data/synctuneCatalog';
import {
  CONFIDENCE_HIGH,
  CONFIDENCE_MEDIUM,
  buildSearchQueries,
  cleanTitle,
  confidenceLevel,
  detectVersion,
  findNoise,
  guessArtistTrack,
  scoreCandidate,
} from '../../lib/synctuneMatcher';
import useLang from '../../i18n/useLang';
import useDocumentMeta from '../../i18n/useDocumentMeta';
import tr from '../../i18n/tr';

const TEXT = {
  es: {
    metaTitle: "SyncTune — Matching por dentro",
    metaDescription: "Pegá el título de un video de YouTube y mirá cómo SyncTune lo limpia, arma las búsquedas y puntúa qué track de Spotify es el correcto.",
    back: "Volver al Lab",
    h1Suffix: "— el matching por dentro",
    intro: "Pegá el título de un video de YouTube y mirá, paso a paso, cómo SyncTune lo limpia, arma las búsquedas y decide qué track de Spotify es el correcto.",
    noteBefore: "El algoritmo es ",
    noteStrong1: "el mismo de SyncTune",
    noteMid: ", portado a JavaScript con idénticos patrones, pesos y umbrales. Lo que cambia es de dónde salen los candidatos: acá es un ",
    noteStrong2: "catálogo de ejemplo",
    noteAfter: ", no la API de Spotify (la app real necesita OAuth, y Spotify limita las apps en desarrollo a 5 usuarios).",
    videoTitle: "Título del video",
    titlePlaceholder: "Artista - Canción (Official Video)",
    durationLabel: "Duración (m:ss)",
    durationPlaceholder: "opcional",
    durationError: "Usá el formato m:ss (por ejemplo 3:45). Mientras tanto se ignora la duración.",
    examples: "Ejemplos:",
    empty: "Escribí un título para ver el análisis.",
    step: (n, title) => `Paso ${n} · ${title}`,
    step1: "Limpieza del título",
    noNoise: "No se detectó ruido para quitar.",
    step2: "Artista y canción",
    artist: "Artista",
    song: "Canción",
    version: "Versión",
    notSeparated: "no se pudo separar",
    original: "original",
    step3: "Búsquedas en Spotify",
    queriesNote: "Se prueban en orden, de la más precisa a la más amplia.",
    step4: "Puntaje de confianza",
    flowLabel: "Pasos del matching",
    scoreFormula: (high, medium) => `Artista 40% + título 40% + duración 10% + versión 10%. Alta ≥ ${high}, media ≥ ${medium}.`,
    levels: { alta: "alta", media: "media", baja: "baja" },
    previewNote: "En SyncTune el mejor candidato se muestra como preview y solo se agrega a Spotify cuando el usuario lo confirma.",
    realApp: "La app real",
    realAppIntro: "Así se ve SyncTune: interfaz oscura (también tiene tema claro) con acento verde, header fijo con pestañas, paleta de comandos con Ctrl+K y modos simple/avanzado y seguro/rápido. Las capturas usan datos de ejemplo.",
    viewFull: (caption) => `Ver captura de ${caption} en tamaño completo`,
  },
  en: {
    metaTitle: "SyncTune — Matching explained",
    metaDescription: "Paste a YouTube video title and see how SyncTune cleans it, builds the searches and scores which Spotify track is the right one.",
    back: "Back to Lab",
    h1Suffix: "— matching under the hood",
    intro: "Paste a YouTube video title and see, step by step, how SyncTune cleans it, builds the searches and decides which Spotify track is the right one.",
    noteBefore: "The algorithm is ",
    noteStrong1: "the same one SyncTune uses",
    noteMid: ", ported to JavaScript with identical patterns, weights and thresholds. What changes is where the candidates come from: here it's a ",
    noteStrong2: "sample catalog",
    noteAfter: ", not the Spotify API (the real app needs OAuth, and Spotify limits apps in development mode to 5 users).",
    videoTitle: "Video title",
    titlePlaceholder: "Artist - Song (Official Video)",
    durationLabel: "Duration (m:ss)",
    durationPlaceholder: "optional",
    durationError: "Use the m:ss format (for example 3:45). Duration is ignored until then.",
    examples: "Examples:",
    empty: "Type a title to see the analysis.",
    step: (n, title) => `Step ${n} · ${title}`,
    step1: "Title cleanup",
    noNoise: "No noise detected to remove.",
    step2: "Artist and song",
    artist: "Artist",
    song: "Song",
    version: "Version",
    notSeparated: "could not be separated",
    original: "original",
    step3: "Spotify searches",
    queriesNote: "Tried in order, from the most precise to the broadest.",
    step4: "Confidence score",
    flowLabel: "Matching steps",
    scoreFormula: (high, medium) => `Artist 40% + title 40% + duration 10% + version 10%. High ≥ ${high}, medium ≥ ${medium}.`,
    levels: { alta: "high", media: "medium", baja: "low" },
    previewNote: "In SyncTune the best candidate is shown as a preview and only added to Spotify once the user confirms it.",
    realApp: "The real app",
    realAppIntro: "This is how SyncTune looks: dark interface (with a light theme too) with a green accent, fixed header with tabs, a command palette with Ctrl+K, and simple/advanced and safe/fast modes. Screenshots use sample data.",
    viewFull: (caption) => `View the ${caption} screenshot at full size`,
  },
};

const WEIGHTS = [
  { key: "artist", label: { es: "Artista", en: "Artist" }, weight: 0.4 },
  { key: "title", label: { es: "Título", en: "Title" }, weight: 0.4 },
  { key: "duration", label: { es: "Duración", en: "Duration" }, weight: 0.1 },
  { key: "version", label: { es: "Versión", en: "Version" }, weight: 0.1 },
];

const LEVEL_STYLES = { alta: "text-green-400", media: "text-amber-400", baja: "text-red-400" };

// Capturas de la interfaz real de SyncTune, tomadas con datos de ejemplo (sin cuentas reales).
const SCREENS = [
  {
    id: "welcome", src: "/images/synctune/welcome.webp",
    caption: { es: "Bienvenida", en: "Welcome" },
    note: { es: "Sin sesión: conectar Spotify y las tres promesas de la app.", en: "Signed out: connect Spotify and the app's three promises." },
  },
  {
    id: "import-song", src: "/images/synctune/import-song.webp",
    caption: { es: "Importar canción", en: "Import song" },
    note: { es: "Candidatos con carátula y badge de confianza alta, media o baja.", en: "Candidates with cover art and a high, medium or low confidence badge." },
  },
  {
    id: "import-playlist", src: "/images/synctune/import-playlist.webp",
    caption: { es: "Importar playlist", en: "Import playlist" },
    note: { es: "Origen YouTube, revisión canción por canción y destino en Spotify.", en: "YouTube source, song-by-song review and Spotify destination." },
  },
  {
    id: "dashboard", src: "/images/synctune/dashboard.webp",
    caption: { es: "Dashboard", en: "Dashboard" },
    note: { es: "Estadísticas de sincronización y actividad reciente.", en: "Sync statistics and recent activity." },
  },
  {
    id: "connections", src: "/images/synctune/connections.webp",
    caption: { es: "Conexiones", en: "Connections" },
    note: { es: "Estado de Spotify y YouTube, sin mostrar tokens.", en: "Spotify and YouTube status, without showing tokens." },
  },
  {
    id: "mobile", src: "/images/synctune/mobile.webp",
    caption: { es: "Responsive", en: "Responsive" },
    note: { es: "La misma interfaz en 375 px de ancho.", en: "The same interface at 375 px wide." },
  },
];

function parseDuration(text) {
  const m = text.trim().match(/^(\d{1,2}):([0-5]\d)$/);
  if (!m) return null;
  return (Number(m[1]) * 60 + Number(m[2])) * 1000;
}

function formatDuration(ms) {
  const s = Math.round(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function Step({ number, title, children }) {
  return (
    <li className="grid min-w-0 grid-cols-[28px_minmax(0,1fr)] gap-3">
      <span aria-hidden="true" className="relative mt-2 flex h-7 w-7 items-center justify-center rounded bg-stone-100 font-mono text-xs font-semibold text-stone-950">
        {number}
      </span>
      <Window title={title} titleClassName="font-mono text-xs uppercase tracking-wider text-stone-400">
        {children}
      </Window>
    </li>
  );
}

export default function SyncTuneDemo() {
  const { lang } = useLang();
  const t = TEXT[lang];
  useDocumentMeta({ title: t.metaTitle, description: t.metaDescription });

  const [title, setTitle] = useState(examples[0].title);
  const [durationText, setDurationText] = useState(formatDuration(examples[0].durationMs));

  const durationMs = parseDuration(durationText);
  const durationInvalid = durationText.trim() !== "" && durationMs === null;

  const analysis = useMemo(() => {
    if (!title.trim()) return null;
    const cleaned = cleanTitle(title);
    return {
      noise: findNoise(title),
      cleaned,
      guess: guessArtistTrack(cleaned),
      version: detectVersion(title),
      queries: buildSearchQueries(title),
      ranking: catalog
        .map((track) => ({ track, ...scoreCandidate(title, durationMs, track) }))
        .sort((a, b) => b.total - a.total)
        .slice(0, 5),
    };
  }, [title, durationMs]);

  const flow = [t.step1, t.step2, t.step3, t.step4].map((label, i) => ({ id: `step-${i + 1}`, label, active: true }));

  return (
    <DemoLayout
      demoId="synctune"
      back={t.back}
      title="SyncTune"
      suffix={t.h1Suffix}
      intro={t.intro}
      flow={<FlowStrip steps={flow} label={t.flowLabel} />}
      noteIcon={LuInfo}
      note={
        <>
          {t.noteBefore}<strong className="text-white">{t.noteStrong1}</strong>{t.noteMid}
          <strong className="text-white">{t.noteStrong2}</strong>{t.noteAfter}
        </>
      }
    >
      {/* Entrada */}
      <Window title="youtube → spotify" className="mt-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_auto]">
          <div className="min-w-0 space-y-2">
            <label htmlFor="yt-title" className="flex items-center gap-2 text-sm font-semibold text-stone-300">
              <LuYoutube className="text-stone-400" /> {t.videoTitle}
            </label>
            <input
              id="yt-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={200}
              placeholder={t.titlePlaceholder}
              className={inputClass()}
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="yt-duration" className="block text-sm font-semibold text-stone-300">{t.durationLabel}</label>
            <input
              id="yt-duration"
              type="text"
              inputMode="numeric"
              value={durationText}
              onChange={(e) => setDurationText(e.target.value)}
              placeholder={t.durationPlaceholder}
              aria-invalid={durationInvalid || undefined}
              className={`${inputClass(durationInvalid)} md:w-36!`}
            />
          </div>
        </div>
        {durationInvalid && <p className="mt-2 text-sm text-red-400">{t.durationError}</p>}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs text-stone-500">{t.examples}</span>
          {examples.map((ex) => (
            <button
              key={ex.title}
              type="button"
              onClick={() => {
                setTitle(ex.title);
                setDurationText(formatDuration(ex.durationMs));
              }}
              className={toggleClass(false)}
            >
              {ex.title}
            </button>
          ))}
        </div>
      </Window>

      {!analysis ? (
        <p className="py-12 text-center text-stone-500">{t.empty}</p>
      ) : (
        <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[2fr_3fr]">
          {/* Pasos */}
          <ol className="relative min-w-0 space-y-4">
            <li aria-hidden="true" className="absolute bottom-0 left-[13px] top-0 w-px bg-stone-700" />
            <Step number={1} title={t.step(1, t.step1)}>
              {analysis.noise.length > 0 ? (
                <div className="mb-3 flex flex-wrap gap-2">
                  {analysis.noise.map((n, i) => (
                    <span key={`${n}-${i}`} className={`${CHIP} text-red-400! line-through`}>
                      {n}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mb-3 text-xs text-stone-500">{t.noNoise}</p>
              )}
              <p className="break-words font-semibold text-white">{analysis.cleaned || "—"}</p>
            </Step>

            <Step number={2} title={t.step(2, t.step2)}>
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                <dt className="text-stone-500">{t.artist}</dt>
                <dd className="break-words text-white">{analysis.guess.artist ?? <span className="text-stone-500">{t.notSeparated}</span>}</dd>
                <dt className="text-stone-500">{t.song}</dt>
                <dd className="break-words text-white">{analysis.guess.track || "—"}</dd>
                <dt className="text-stone-500">{t.version}</dt>
                <dd className="text-white">{analysis.version ?? <span className="text-stone-500">{t.original}</span>}</dd>
              </dl>
            </Step>

            <Step number={3} title={t.step(3, t.step3)}>
              <ol className="space-y-2">
                {analysis.queries.map((q, i) => (
                  <li key={q} className="break-all rounded border border-stone-700/70 bg-stone-950 px-2.5 py-1.5 font-mono text-xs text-stone-300">
                    <span className="mr-2 text-stone-500">{i + 1}.</span>{q}
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-xs text-stone-500">{t.queriesNote}</p>
            </Step>
          </ol>

          {/* Ranking */}
          <Window title={t.step(4, t.step4)}>
            <p className="mb-4 text-sm text-stone-400">{t.scoreFormula(CONFIDENCE_HIGH, CONFIDENCE_MEDIUM)}</p>

            <ol className={`${CELLS} grid-cols-1`}>
              {analysis.ranking.map((r, idx) => {
                const level = confidenceLevel(r.total);
                return (
                  <li key={r.track.id} className={`min-w-0 p-4 ${idx === 0 ? "bg-stone-950 shadow-[inset_2px_0_0_var(--color-stone-100)]" : "surface"}`}>
                    <div className="mb-3 flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="flex items-center gap-2 break-words font-semibold text-white">
                          <LuMusic className="shrink-0 text-stone-400" /> {r.track.name}
                        </p>
                        <p className="break-words text-sm text-stone-400">
                          {r.track.artists} · {r.track.album} · {formatDuration(r.track.durationMs)}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="text-3xl font-light tabular-nums text-white">{r.total}</p>
                        <span className={`inline-block rounded border border-current px-2 text-[11px] font-semibold uppercase tracking-wider ${LEVEL_STYLES[level]}`}>
                          {t.levels[level]}
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {WEIGHTS.map(({ key, label, weight }) => (
                        <div key={key}>
                          <div className="mb-1 flex justify-between text-[11px] text-stone-500">
                            <span>{tr(label, lang)}</span>
                            <span className="tabular-nums">{Math.round(r.parts[key] * weight * 100)}/{weight * 100}</span>
                          </div>
                          <div className="h-1 bg-stone-800">
                            <div className="h-full bg-stone-300" style={{ width: `${r.parts[key] * 100}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </li>
                );
              })}
            </ol>

            <p className="mt-4 flex items-center gap-2 text-xs text-stone-500">
              <LuArrowRight className="shrink-0" />
              {t.previewNote}
            </p>
          </Window>
        </div>
      )}

      {/* La app real */}
      <section className="mt-16 sm:mt-24">
        <p className={`mb-3 ${EYEBROW}`}>SyncTune</p>
        <h2 className="flex items-center gap-3 text-3xl lg:text-5xl font-light text-white">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#1db954]" aria-hidden="true" />
          {t.realApp}
        </h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-stone-400">{t.realAppIntro}</p>
        <div className={`${CELLS} mt-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`}>
          {SCREENS.map((screen) => {
            const caption = tr(screen.caption, lang);
            return (
              <figure key={screen.id} className="surface group min-w-0 p-6">
                <a
                  href={screen.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded border border-stone-700/70 bg-stone-950 transition-colors hover:border-stone-500"
                  aria-label={t.viewFull(caption)}
                >
                  <img
                    src={screen.src}
                    alt={`SyncTune — ${caption}`}
                    loading="lazy"
                    width="1280"
                    height="800"
                    className="w-full aspect-[16/10] object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
                  />
                </a>
                <figcaption className="mt-3">
                  <p className="font-semibold text-white">{caption}</p>
                  <p className="text-sm text-stone-500">{tr(screen.note, lang)}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>
    </DemoLayout>
  );
}
