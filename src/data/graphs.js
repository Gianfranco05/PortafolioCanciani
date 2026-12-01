// Nodos y trazos de los gráficos de encabezado (coordenadas de 0 a 100).
const node = (id, x, y, label = id, tone) => ({ id, x, y, label, tone });

export const projectsGraph = {
  paths: ["M6 50H91", "M16 50V16H40", "M30 50V84H52", "M48 50V28H70", "M64 50V74H84"],
  nodes: [
    node("main", 6, 50, "main", "solid"),
    node("facetrack", 44, 16, "FaceTrack"),
    node("synctune", 56, 84, "SyncTune"),
    node("ecommerce", 74, 28, "Ecommerce"),
    node("siem", 84, 74, "SIEM ML"),
    node("head", 91, 50, "HEAD", "solid"),
  ],
};

export const experienceGraph = {
  paths: ["M30 38H14V14", "M30 38H12V62", "M30 38H48V12", "M30 38L70 64", "M70 64H86V40", "M70 64H84V88", "M70 64H50V88"],
  nodes: [
    node("python", 14, 14, "Python"),
    node("fastapi", 12, 62, "FastAPI"),
    node("react", 48, 12, "React"),
    node("utn", 30, 38, "UTN", "solid"),
    node("celsius", 70, 64, "Celsius", "solid"),
    node("java", 86, 40, "Java"),
    node("spring", 84, 88, "Spring Boot"),
    node("algorithms", 50, 88, { es: "Algoritmos", en: "Algorithms" }),
  ],
};

export const contactGraph = {
  paths: ["M10 50H34V18H66V50H86", "M34 50V82H66V50"],
  nodes: [
    node("you", 10, 50, { es: "vos", en: "you" }, "solid"),
    node("form", 50, 18, { es: "formulario", en: "form" }),
    node("whatsapp", 50, 82, "WhatsApp"),
    node("me", 86, 50, "Gianfranco", "solid"),
  ],
};

export const notFoundGraph = {
  paths: ["M8 50H36", "M64 50H86", "M20 50V18H40", "M80 50V82H60"],
  nodes: [
    node("home", 8, 50, "/", "solid"),
    node("projects", 40, 18, "/projects"),
    node("lab", 60, 82, "/lab"),
    node("contact", 86, 50, "/contact"),
    node("lost", 50, 50, "404", "lost"),
  ],
};
