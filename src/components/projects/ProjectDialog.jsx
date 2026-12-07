import { useEffect, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { FaGithub, FaExternalLinkAlt, FaPlay } from "react-icons/fa";
import { HiArrowLeft, HiArrowRight, HiX } from "react-icons/hi";
import { useReducedMotion } from "framer-motion";
import Chips from "../ui/Chips";
import MockFrame from "../ui/MockFrame";
import FaceMock from "../graphics/FaceMock";
import SyncTuneMock from "../graphics/SyncTuneMock";
import SiemMock from "../graphics/SiemMock";
import { BTN_PRIMARY, BTN_SECONDARY, BTN_SQUARE, EYEBROW } from "../ui/styles";
import tr from "../../i18n/tr";

// Proyectos con maqueta propia; el resto muestra su portada.
const MOCKS = { "detector-rostros": FaceMock, synctune: SyncTuneMock, "siem-ml": SiemMock };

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
        className="block w-full aspect-[16/10] object-cover"
      />
    </MockFrame>
  );
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Ventana modal con el detalle completo. Se amplía desde la tarjeta de origen (origin = su rectángulo).
export default function ProjectDialog({ project, index, count, origin, lang, t, onClose, onMove }) {
  const reduce = useReducedMotion();
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const first = useRef(true);

  // Ampliación desde la tarjeta (solo al abrir; al pasar de proyecto solo entra el contenido).
  useLayoutEffect(() => {
    const el = dialogRef.current;
    if (!first.current || reduce || !origin || !el?.animate) return;
    const r = el.getBoundingClientRect();
    const dx = origin.left + origin.width / 2 - (r.left + r.width / 2);
    const dy = origin.top + origin.height / 2 - (r.top + r.height / 2);
    el.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(${origin.width / r.width}, ${origin.height / r.height})`, opacity: 0.4 },
        { transform: "none", opacity: 1 },
      ],
      { duration: 380, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    );
  }, [reduce, origin]);

  useEffect(() => {
    first.current = false;
  }, []);

  // Foco al botón de cerrar y bloqueo del scroll de la página sin salto.
  useEffect(() => {
    closeRef.current?.focus();
    const html = document.documentElement;
    const prev = { overflow: html.style.overflow, pad: html.style.paddingRight };
    const bar = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    if (bar > 0) html.style.paddingRight = `${bar}px`;
    return () => {
      html.style.overflow = prev.overflow;
      html.style.paddingRight = prev.pad;
    };
  }, []);

  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowLeft" && index > 0) onMove(-1);
    else if (e.key === "ArrowRight" && index < count - 1) onMove(1);
    else if (e.key === "Tab") {
      const items = [...dialogRef.current.querySelectorAll(FOCUSABLE)];
      if (!items.length) return;
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    }
  };

  const num = String(index + 1).padStart(2, "0");
  const total = String(count).padStart(2, "0");

  // En el body para quedar por encima del menú fijo, sin depender del contenedor de transiciones.
  return createPortal(
    <div
      className="project-overlay"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={onKeyDown}
    >
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" className="project-dialog">
        <div className="project-dialog-bar">
          <p className={EYEBROW} aria-live="polite">
            {num} / {total}
          </p>
          <div className="flex gap-2">
            <button type="button" className={BTN_SQUARE} onClick={() => onMove(-1)} disabled={index === 0} aria-label={t.prev}>
              <HiArrowLeft />
            </button>
            <button type="button" className={BTN_SQUARE} onClick={() => onMove(1)} disabled={index === count - 1} aria-label={t.next}>
              <HiArrowRight />
            </button>
            <button ref={closeRef} type="button" className={BTN_SQUARE} onClick={onClose} aria-label={t.close}>
              <HiX />
            </button>
          </div>
        </div>
        <div key={project.id} className="project-dialog-body">
          <div className="min-w-0">
            <h2 id="project-dialog-title" className="text-3xl lg:text-4xl font-light leading-tight text-white">
              {tr(project.name, lang)}
            </h2>
            <p className="mt-4 leading-relaxed text-stone-400">{tr(project.description, lang)}</p>
            <Chips items={project.tech} lang={lang} className="mt-4" />
            <Actions project={project} t={t} />
          </div>
          <div className="min-w-0">
            <Visual project={project} lang={lang} t={t} />
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
