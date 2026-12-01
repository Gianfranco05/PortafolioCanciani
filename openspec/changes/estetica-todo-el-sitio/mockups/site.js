// Interacciones de los bocetos. En el sitio real las resuelven React y Framer Motion.
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Modo papel
document.querySelectorAll("[data-paper]").forEach((b) =>
  b.addEventListener("click", () => {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "paper" ? "" : "paper";
  })
);

// Entradas al hacer scroll
if (!reduce && "IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver((entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    })
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

// Brillo que sigue al cursor en las celdas
document.querySelectorAll(".cell").forEach((c) =>
  c.addEventListener("mousemove", (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", `${e.clientX - r.left}px`);
    c.style.setProperty("--my", `${e.clientY - r.top}px`);
  })
);

// Filtro de proyectos
const chips = document.querySelectorAll(".filter .fchip");
const count = document.getElementById("count");
const applyFilter = (tech) => {
  let n = 0;
  document.querySelectorAll("[data-tech]").forEach((el) => {
    const show = !tech || el.dataset.tech.split("|").includes(tech);
    el.hidden = !show;
    if (show) el.classList.toggle("flip", n++ % 2 === 1);
  });
  chips.forEach((c) => c.setAttribute("aria-pressed", c.dataset.f === tech));
  count.innerHTML = tech ? `${n} de ${count.dataset.total} proyectos · <button type="button">Quitar filtro</button>` : "";
  count.querySelector("button")?.addEventListener("click", () => applyFilter(""));
};
chips.forEach((c) => c.addEventListener("click", () => applyFilter(c.dataset.f)));

// Malla ilustrativa del rostro
const mesh = document.getElementById("mesh");
if (mesh) {
  const svg = (tag, attrs) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    mesh.appendChild(el);
  };
  const rings = [[38, 52, 30], [29, 40, 22], [19, 27, 16], [9, 13, 9]];
  const points = rings.map(([rx, ry, n]) => Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [100 + rx * Math.cos(a), 75 + ry * Math.sin(a)];
  }));
  points.forEach((ring, r) => ring.forEach(([x, y], i) => {
    const [nx, ny] = ring[(i + 1) % ring.length];
    svg("line", { x1: x, y1: y, x2: nx, y2: ny });
    const inner = points[r + 1];
    if (inner) {
      const [ix, iy] = inner[Math.round((i / ring.length) * inner.length) % inner.length];
      svg("line", { x1: x, y1: y, x2: ix, y2: iy });
    }
    svg("circle", { cx: x, cy: y, r: 0.9 });
  }));
  [[86, 62], [114, 62]].forEach(([x, y]) => svg("circle", { cx: x, cy: y, r: 2.5 }));
  svg("path", { class: "box", d: "M52 30V16h14M134 16h14v14M148 120v14h-14M66 134H52v-14" });
}

// Barras de la ventana de eventos (rojas = anómalas)
const bars = document.getElementById("bars");
if (bars) {
  for (let i = 0; i < 36; i++) {
    const hit = i === 12 || i === 13 || i === 27;
    const el = document.createElement("i");
    el.style.setProperty("--h", `${hit ? 85 + (i % 3) * 5 : 18 + ((i * 17) % 34)}%`);
    el.style.setProperty("--d", `${i * 18}ms`);
    if (hit) el.className = "hit";
    bars.appendChild(el);
  }
}

// Burbuja animada
document.querySelectorAll("[data-sort]").forEach((box) => {
  const START = [9, 4, 12, 2, 14, 7, 1, 11, 5, 13, 3, 10, 6, 8];
  let items = START.map((v) => {
    const el = document.createElement("i");
    el.style.height = `${(v / 14) * 100}%`;
    box.appendChild(el);
    return { v, el };
  });
  const place = () => items.forEach((it, i) => (it.el.style.left = `${(i / 14) * 100}%`));
  place();
  if (reduce) return;
  let i = 0, end = items.length - 1;
  setInterval(() => {
    items.forEach((it) => it.el.classList.remove("cur"));
    if (end <= 0) {
      items = START.map((v) => items.find((it) => it.v === v));
      end = items.length - 1;
      i = 0;
    } else {
      const a = items[i], b = items[i + 1];
      a.el.classList.add("cur");
      b.el.classList.add("cur");
      if (a.v > b.v) [items[i], items[i + 1]] = [b, a];
      if (++i >= end) { i = 0; end -= 1; }
    }
    place();
  }, 380);
});
