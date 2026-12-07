import { handleSpotlightMove } from "../../lib/motion";
import tr from "../../i18n/tr";

const MAX_TECH = 3;

// Tarjeta mínima: ícono (portada recortada), nombre y hasta tres tecnologías. Un solo control.
// Las copias del bucle (clone) no se anuncian ni reciben foco.
export default function ProjectCard({ project, lang, onOpen, clone = false, openLabel }) {
  const shown = project.tech.slice(0, MAX_TECH);
  const extra = project.tech.length - shown.length;
  const name = tr(project.name, lang);

  return (
    <li className="project-slot" aria-hidden={clone || undefined}>
      <button
        type="button"
        data-pid={project.id}
        tabIndex={clone ? -1 : undefined}
        aria-haspopup="dialog"
        aria-label={clone ? undefined : openLabel(name)}
        onClick={(e) => onOpen(project.id, e.currentTarget)}
        onPointerMove={handleSpotlightMove}
        className="project-card spotlight"
      >
        <img src={project.image} alt="" loading="lazy" className="project-card-img" />
        <span className="project-card-body">
          <span className="project-card-title">{name}</span>
          <span className="project-card-chips">
            {shown.map((tech) => (
              <span key={tr(tech, "es")} className="project-chip">
                {tr(tech, lang)}
              </span>
            ))}
            {extra > 0 && <span className="project-chip project-chip-more">+{extra}</span>}
          </span>
        </span>
      </button>
    </li>
  );
}
