// Prototipo del carrusel de proyectos. En el sitio real lo resuelven componentes de React y Framer Motion.
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

const PROJECTS = [
  { id: "detector-rostros", name: "FaceTrack — Reconocimiento Facial", img: "facetrack", tech: ["Python", "FastAPI", "OpenCV", "MediaPipe", "PostgreSQL", "SQLAlchemy", "React", "TypeScript"], demo: "../../estetica-todo-el-sitio/mockups/facetrack.html", repo: "https://github.com/Gianfranco05/reconocimiento_facial",
    desc: "Evolución de un detector de rostros a una app completa de visión artificial: reconoce personas registradas en tiempo real (conocido/desconocido con umbral configurable, varios rostros por frame), gestiona personas y sus embeddings faciales, registra asistencia de entrada/salida con cooldown anti-duplicados, historial y estadísticas, landmarks y una prueba básica de liveness por parpadeo. API REST en FastAPI con PostgreSQL y dashboard en React + TypeScript. Procesamiento 100% local, sin guardar imágenes ni video por defecto." },
  { id: "synctune", name: "SyncTune — YouTube ⇄ Spotify", img: "synctune", tech: ["FastAPI", "React", "TypeScript", "PostgreSQL", "SQLAlchemy", "Alembic", "OAuth 2.0", "Docker", "pytest", "Vitest"], demo: "../../estetica-todo-el-sitio/mockups/synctune.html", repo: "https://github.com/Gianfranco05/SyncTune_v1",
    desc: "Plataforma personal que conecta YouTube con Spotify: importás una canción o una playlist entera, con coincidencias puntuadas por confianza (alta/media/baja), detección de duplicados, vista previa y confirmación explícita antes de tocar nada, e historial. Suma dashboard, centro de Conexiones, herramientas de playlists (comparar, detectar duplicados, fusionar), paleta de comandos (Ctrl+K) y modos simple/avanzado y seguro/rápido. Interfaz oscura con acento verde, tema claro y diseño responsive. OAuth2 con Spotify y Google (solo lectura), tokens cifrados con Fernet y 132 tests (pytest + Vitest)." },
  { id: "ecommerce-componentes", name: "Ecommerce de Componentes Tecnológicos", img: "ecommerce-componentes", tech: ["Java", "Spring Boot", "React", "PostgreSQL", "Mercado Pago", "JavaScript"], repos: [["Frontend", "https://github.com/Gianfranco05/EcommercePetaByte"], ["Backend", "https://github.com/Gianfranco05/E-commerce_Back"]],
    desc: "Plataforma de comercio electrónico fullstack especializada en componentes de hardware. Backend robusto en Java con Spring Boot y PostgreSQL, frontend dinámico en React. Carrito de compras, gestión de inventario, autenticación de usuarios y pagos integrados con Mercado Pago." },
  { id: "ecommerce-alimentos", name: "Ecommerce de Alimentos", img: "ecommerce-alimentos", tech: ["FastAPI", "React", "TypeScript", "Tailwind CSS", "MySQL", "WebSocket", "JWT", "Mercado Pago", "Python"], repo: "https://github.com/Gianfranco05/FoodStore_SDD_Canciani",
    desc: "Plataforma de delivery y comercio electrónico para alimentos con actualizaciones en tiempo real vía WebSocket. Backend en FastAPI con MySQL, autenticación JWT, frontend en React con TypeScript y Tailwind CSS. Carrito de compras, seguimiento de pedidos en vivo y pasarela de pagos Mercado Pago." },
  { id: "gestion-personal-web", name: "App de Gestión Personal Integral (Web)", img: "gestion-personal-web", tech: ["FastAPI", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Python"], repo: "https://github.com/Gianfranco05/AgendaPersonalWeb",
    desc: "Aplicación web fullstack orientada a la productividad y administración de la vida personal. Módulos integrados para gestión de notas con búsqueda, calendario de eventos con recordatorios y control de finanzas personales con gráficos de gastos. Backend en FastAPI con PostgreSQL y frontend en React con TypeScript y Tailwind CSS." },
  { id: "gestion-personal-mobile", name: "App de Gestión Personal Integral (Mobile)", img: "gestion-personal-mobile", tech: ["React Native", "Expo", "FastAPI", "TypeScript", "PostgreSQL", "Python"],
    desc: "Versión mobile de la misma app de productividad personal — notas, calendario de eventos y finanzas personales — construida con React Native y Expo, consumiendo el mismo backend en FastAPI con PostgreSQL." },
  { id: "siem-ml", name: "SIEM Inteligente con Machine Learning", img: "siem-ml", tech: ["Python", "Docker", "n8n", "Machine Learning", "Elasticsearch", "PostgreSQL", "Grafana"], demo: "../../estetica-todo-el-sitio/mockups/siem.html", repo: "https://github.com/Gianfranco05/Tesis_SiemInteligenteMachineLearning_Canciani",
    desc: "Proyecto de tesis: Sistema de Información y Gestión de Eventos de Seguridad (SIEM) automatizado e inteligente. Arquitectura de detección de anomalías en tiempo real con Machine Learning, orquestación de flujos con n8n, almacenamiento en Elasticsearch y PostgreSQL, y dashboards de monitoreo en Grafana para análisis y respuesta automatizada ante incidentes." },
];
const TOTAL = PROJECTS.length;
const pad = (n) => String(n).padStart(2, "0");

// Modo papel
document.querySelectorAll("[data-paper]").forEach((b) =>
  b.addEventListener("click", () => {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "paper" ? "" : "paper";
  })
);

const wrap = document.getElementById("marquee");
const row = document.getElementById("row");
const pauseBtn = document.getElementById("pause");
const filterCount = document.getElementById("count");
const empty = document.getElementById("empty");
const overlay = document.getElementById("overlay");
const dialog = document.getElementById("dialog");
const CARD = 220 + 16; // ancho de tarjeta + separación
const SPEED = 40; // px por segundo
let visible = PROJECTS.slice();
let userPaused = false;

/* ───────── Fila en movimiento ───────── */
function card(p, clone) {
  const li = document.createElement("li");
  const extra = p.tech.length - 3;
  if (clone) li.setAttribute("aria-hidden", "true");
  li.innerHTML = `<button type="button" class="pcard mini" data-id="${p.id}" aria-haspopup="dialog"${clone ? ' tabindex="-1"' : ""}>
    <img src="../../../../public/images/${p.img}.svg" alt="" loading="lazy">
    <span class="pcard-body">
      <h3>${p.name}</h3>
      <span class="chips">${p.tech.slice(0, 3).map((t) => `<span class="chip">${t}</span>`).join("")}${extra > 0 ? `<span class="chip more-chip">+${extra}</span>` : ""}</span>
    </span></button>`;
  return li;
}

function render() {
  row.innerHTML = "";
  empty.hidden = visible.length > 0;
  const setW = visible.length * CARD;
  const fits = setW <= wrap.clientWidth;
  wrap.classList.toggle("still", still || fits);
  if (!visible.length) return;
  if (still || fits) {
    visible.forEach((p) => row.appendChild(card(p, false)));
    row.style.removeProperty("--dur");
    return;
  }
  // Una mitad cubre el ancho de la pantalla; la segunda es una copia para que el bucle no se corte.
  const k = Math.ceil(wrap.clientWidth / setW);
  for (let half = 0; half < 2; half++) {
    for (let i = 0; i < k; i++) visible.forEach((p) => row.appendChild(card(p, half === 1)));
  }
  row.style.setProperty("--dur", `${(k * setW) / SPEED}s`);
}

row.addEventListener("pointermove", (e) => {
  const c = e.target.closest(".pcard");
  if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty("--mx", `${e.clientX - r.left}px`);
  c.style.setProperty("--my", `${e.clientY - r.top}px`);
});

function setPaused() {
  wrap.classList.toggle("paused", userPaused || !overlay.hidden);
}
pauseBtn.addEventListener("click", () => {
  userPaused = !userPaused;
  pauseBtn.setAttribute("aria-pressed", userPaused);
  pauseBtn.querySelector("span").textContent = userPaused ? "Reanudar movimiento" : "Pausar movimiento";
  pauseBtn.querySelector("use").setAttribute("href", userPaused ? "#i-play" : "#i-pause");
  setPaused();
});
if (still) pauseBtn.hidden = true;
addEventListener("resize", render);

/* ───────── Filtro ───────── */
const chips = document.querySelectorAll(".filter .fchip");
function applyFilter(tech) {
  visible = tech ? PROJECTS.filter((p) => p.tech.includes(tech)) : PROJECTS.slice();
  chips.forEach((c) => c.setAttribute("aria-pressed", c.dataset.f === tech));
  filterCount.innerHTML = tech ? `${visible.length} de ${TOTAL} proyectos · <button type="button">Quitar filtro</button>` : "";
  filterCount.querySelector("button")?.addEventListener("click", () => applyFilter(""));
  render();
}
chips.forEach((c) => c.addEventListener("click", () => applyFilter(c.dataset.f)));

/* ───────── Ventana de detalle ───────── */
let current = -1;
let lastFocus = null;

function actions(p) {
  const out = [];
  if (p.demo) out.push(`<a class="btn btn-primary" href="${p.demo}"><svg class="ico sm" aria-hidden="true"><use href="#i-play"/></svg> Probar demo</a>`);
  if (p.repos) p.repos.forEach(([l, u]) => out.push(`<a class="btn" href="${u}" target="_blank" rel="noopener noreferrer"><svg class="ico sm" aria-hidden="true"><use href="#i-github"/></svg> ${l}</a>`));
  else if (p.repo) out.push(`<a class="btn" href="${p.repo}" target="_blank" rel="noopener noreferrer"><svg class="ico sm" aria-hidden="true"><use href="#i-github"/></svg> Ver Código</a>`);
  else out.push(`<span class="btn off"><svg class="ico sm" aria-hidden="true"><use href="#i-github"/></svg> Repo próximamente</span>`);
  return out.join("");
}

function fill() {
  const p = visible[current];
  dialog.querySelector(".dialog-count").textContent = `${pad(PROJECTS.indexOf(p) + 1)} / ${pad(TOTAL)}`;
  dialog.querySelector(".dialog-body").innerHTML = `<div class="dialog-main">
    <div class="dialog-visual"><img src="../../../../public/images/${p.img}.svg" alt="Portada de ${p.name}"><span class="chip tag">portada</span></div>
    <div><h2 id="dialog-title">${p.name}</h2><p class="desc">${p.desc}</p>
    <ul class="chips">${p.tech.map((t) => `<li class="chip">${t}</li>`).join("")}</ul>
    <div class="actions">${actions(p)}</div></div></div>`;
  dialog.querySelector("[data-prev]").disabled = current === 0;
  dialog.querySelector("[data-next]").disabled = current === visible.length - 1;
  dialog.scrollTop = 0;
}

function lock(on) {
  const root = document.documentElement;
  if (on) {
    const gap = innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    root.style.paddingRight = gap ? `${gap}px` : "";
  } else {
    root.style.overflow = "";
    root.style.paddingRight = "";
  }
}

function open(id, from, animate = true) {
  current = visible.findIndex((p) => p.id === id);
  if (current < 0) return;
  lastFocus = from || row.querySelector(`[data-id="${id}"]`);
  lock(true);
  overlay.hidden = false;
  setPaused();
  fill();
  dialog.querySelector("[data-close]").focus();
  if (still || !animate || !from) return;
  // La tarjeta se ve crecer: la ventana parte del tamaño y la posición de la tarjeta.
  const a = from.getBoundingClientRect();
  const b = dialog.getBoundingClientRect();
  dialog.animate(
    [
      { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`, opacity: 0.2 },
      { transform: "none", opacity: 1 },
    ],
    { duration: 420, easing: "cubic-bezier(.16,1,.3,1)" }
  );
  overlay.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260 });
}

function close() {
  if (overlay.hidden) return;
  const done = () => {
    overlay.hidden = true;
    lock(false);
    setPaused();
    (row.querySelector(`[data-id="${visible[current]?.id}"]:not([tabindex="-1"])`) || lastFocus)?.focus({ preventScroll: true });
  };
  if (still) return done();
  overlay.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180 }).onfinish = done;
}

function move(dir) {
  const next = current + dir;
  if (next < 0 || next >= visible.length) return;
  current = next;
  fill();
}

row.addEventListener("click", (e) => {
  const c = e.target.closest(".pcard");
  if (c) open(c.dataset.id, c);
});
overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
dialog.querySelector("[data-close]").addEventListener("click", close);
dialog.querySelector("[data-prev]").addEventListener("click", () => move(-1));
dialog.querySelector("[data-next]").addEventListener("click", () => move(1));
addEventListener("keydown", (e) => {
  if (overlay.hidden) return;
  if (e.key === "Escape") { e.preventDefault(); close(); }
  else if (e.key === "ArrowLeft") move(-1);
  else if (e.key === "ArrowRight") move(1);
  else if (e.key === "Tab") {
    const f = [...dialog.querySelectorAll("a[href], button:not([disabled])")];
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

render();
const params = new URLSearchParams(location.search);
if (params.get("filter")) applyFilter(params.get("filter"));
if (params.get("open")) open(params.get("open"), null, false);
if (params.get("paused")) pauseBtn.click();
if (params.get("t")) row.style.animationDelay = `-${params.get("t")}s`;
