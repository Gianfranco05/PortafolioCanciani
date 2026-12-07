import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import ProjectCard from "./ProjectCard";

const SLOT = 236; // 220 px de tarjeta + 16 px de separación
const SPEED = 40; // px por segundo
const WHEEL_SPEED = 560; // px/s mientras se gira la rueda, hacia cualquiera de los dos lados
const WHEEL_HOLD = 160; // ms que dura el impulso tras el último giro

// Fila de tarjetas en movimiento continuo. El listado va dos veces y la pista se desplaza con
// requestAnimationFrame, así la rueda del mouse puede acelerarla o invertirla sin cortes.
// Si una vuelta cabe en el ancho, o con movimiento reducido, la fila queda quieta.
export default function ProjectMarquee({ projects, lang, paused, onOpen, openLabel, label }) {
  const reduce = useReducedMotion();
  const wrapRef = useRef(null);
  const rowRef = useRef(null);
  const [width, setWidth] = useState(0);
  const pausedRef = useRef(paused);
  const motion = useRef({ x: 0, vel: SPEED, auto: 1, hover: false, focus: false, dir: 0, until: 0 });

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    const update = () => setWidth(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const setWidthPx = projects.length * SLOT;
  const still = reduce || setWidthPx - 16 <= width;

  useEffect(() => {
    const wrap = wrapRef.current;
    const row = rowRef.current;
    const m = motion.current;
    if (still || !wrap || !row) {
      if (row) row.style.transform = "";
      return undefined;
    }

    let raf = 0;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const idle = m.hover || m.focus || pausedRef.current;
      const wheel = now < m.until;
      const target = wheel ? m.dir * WHEEL_SPEED : idle ? 0 : m.auto * SPEED;
      m.vel += (target - m.vel) * Math.min(1, dt * 8);
      m.x = (((m.x + m.vel * dt) % setWidthPx) + setWidthPx) % setWidthPx;
      row.style.transform = `translate3d(${-m.x}px, 0, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // Solo se captura la rueda con el cursor sobre la fila; en el resto de la página sigue el scroll normal.
    const onWheel = (e) => {
      const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (!d) return;
      e.preventDefault();
      m.dir = Math.sign(d);
      m.auto = m.dir; // el movimiento automático sigue hacia el último lado girado
      m.until = performance.now() + WHEEL_HOLD;
    };
    const set = (key, value) => () => {
      m[key] = value;
    };
    const onFocusOut = (e) => {
      if (!wrap.contains(e.relatedTarget)) m.focus = false;
    };
    const handlers = [
      ["wheel", onWheel, { passive: false }],
      ["pointerenter", set("hover", true)],
      ["pointerleave", set("hover", false)],
      ["focusin", set("focus", true)],
      ["focusout", onFocusOut],
    ];
    handlers.forEach(([type, fn, opts]) => wrap.addEventListener(type, fn, opts));

    return () => {
      cancelAnimationFrame(raf);
      handlers.forEach(([type, fn, opts]) => wrap.removeEventListener(type, fn, opts));
      m.hover = false;
      m.focus = false;
    };
  }, [still, setWidthPx]);

  return (
    <div ref={wrapRef} className={`project-marquee ${still ? "is-still" : ""}`} data-marquee>
      <ul ref={rowRef} className="project-row" aria-label={label}>
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} lang={lang} onOpen={onOpen} openLabel={openLabel} />
        ))}
        {!still &&
          projects.map((p) => (
            <ProjectCard key={`${p.id}-clone`} project={p} lang={lang} onOpen={onOpen} openLabel={openLabel} clone />
          ))}
      </ul>
    </div>
  );
}
