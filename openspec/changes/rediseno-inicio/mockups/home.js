// Interacciones del boceto. En el sitio real las resuelven React y Framer Motion.
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Modo papel
const paperButtons = document.querySelectorAll("[data-paper]");
const syncPaper = () => {
  const paper = document.documentElement.dataset.theme === "paper";
  paperButtons.forEach((b) => {
    b.setAttribute("aria-pressed", paper);
    if (b.hasAttribute("data-label")) b.textContent = paper ? "Volver al modo oscuro" : "Probar el modo papel";
  });
};
paperButtons.forEach((b) =>
  b.addEventListener("click", () => {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "paper" ? "" : "paper";
    syncPaper();
  })
);
syncPaper();

// Foto con efecto moneda
const coin = document.querySelector(".coin");
coin.addEventListener("click", () => coin.classList.toggle("flipped"));

// Franja continua: duplica el contenido para que el desplazamiento no tenga cortes
if (!reduce) document.querySelectorAll("[data-repeat]").forEach((t) => (t.innerHTML += t.innerHTML));

// Malla ilustrativa del rostro
const mesh = document.getElementById("mesh");
const svg = (tag, attrs) => {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  mesh.appendChild(el);
};
const rings = [[38, 52, 30], [29, 40, 22], [19, 27, 16], [9, 13, 9]];
const points = rings.map(([rx, ry, n]) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [100 + rx * Math.cos(a), 75 + ry * Math.sin(a)];
  })
);
points.forEach((ring, r) => {
  ring.forEach(([x, y], i) => {
    const [nx, ny] = ring[(i + 1) % ring.length];
    svg("line", { x1: x, y1: y, x2: nx, y2: ny });
    const inner = points[r + 1];
    if (inner) {
      const [ix, iy] = inner[Math.round((i / ring.length) * inner.length) % inner.length];
      svg("line", { x1: x, y1: y, x2: ix, y2: iy });
    }
    svg("circle", { cx: x, cy: y, r: 0.9 });
  });
});
[[86, 62], [114, 62]].forEach(([x, y]) => svg("circle", { cx: x, cy: y, r: 2.5 }));
svg("path", { class: "box", d: "M52 30V16h14M134 16h14v14M148 120v14h-14M66 134H52v-14" });

// Barras de la ventana de eventos (rojas = anómalas)
const bars = document.getElementById("bars");
for (let i = 0; i < 36; i++) {
  const hit = i === 12 || i === 13 || i === 27;
  const el = document.createElement("i");
  el.style.setProperty("--h", `${hit ? 85 + (i % 3) * 5 : 18 + ((i * 17) % 34)}%`);
  el.style.setProperty("--d", `${i * 18}ms`);
  if (hit) el.className = "hit";
  bars.appendChild(el);
}

// Burbuja animada en el mosaico del Lab
const sort = document.getElementById("sort");
const START = [9, 4, 12, 2, 14, 7, 1, 11, 5, 13, 3, 10, 6, 8];
let items = START.map((v) => {
  const el = document.createElement("i");
  el.style.height = `${(v / 14) * 100}%`;
  sort.appendChild(el);
  return { v, el };
});
const place = () => items.forEach((it, i) => (it.el.style.left = `${(i / 14) * 100}%`));
place();
if (!reduce) {
  let i = 0;
  let swapped = false;
  setInterval(() => {
    items.forEach((it) => it.el.classList.remove("cur"));
    if (i >= items.length - 1) {
      if (!swapped) items = START.map((v) => items.find((it) => it.v === v));
      i = 0;
      swapped = false;
    } else {
      if (items[i].v > items[i + 1].v) {
        [items[i], items[i + 1]] = [items[i + 1], items[i]];
        swapped = true;
      }
      items[i + 1].el.classList.add("cur");
      i++;
    }
    place();
  }, 380);
}

// Brillo que sigue al cursor
document.querySelectorAll(".cell").forEach((c) =>
  c.addEventListener("mousemove", (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", `${e.clientX - r.left}px`);
    c.style.setProperty("--my", `${e.clientY - r.top}px`);
  })
);

// Entradas al hacer scroll y contadores
if (!reduce && "IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.classList.add("in");
        observer.unobserve(target);
        const counter = target.querySelector("[data-count]");
        if (!counter) return;
        const end = Number(counter.dataset.count);
        const t0 = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - t0) / 1200);
          counter.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}
