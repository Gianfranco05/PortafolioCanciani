// Textos y datos del Inicio. Los campos bilingües ({ es, en }) se resuelven con tr().
import { FaGithub, FaLinkedin, FaInstagram, FaServer, FaCode, FaDatabase, FaUsers, FaBrain, FaRocket, FaHandshake, FaBook, FaMobileAlt } from "react-icons/fa";
import projects from "./projects";
import experience from "./experience";
import labDemos from "./lab";

export const TEXT = {
  es: {
    metaTitle: "Desarrollador de Software",
    metaDescription: "Gianfranco Canciani, desarrollador backend y docente de programación en Mendoza, Argentina. Proyectos con Python, Java, React y React Native (apps mobile) y demos para probar en vivo.",
    badge: "Desarrollador de Software · Docente",
    hello: "Hola, soy",
    intro: "Soy desarrollador backend en Mendoza, Argentina. Construyo APIs y aplicaciones web con Python (FastAPI), Java (Spring Boot) y React, además de apps mobile con React Native y Expo, y enseño programación en la UTN y en el Instituto Celsius. Me gusta resolver problemas reales con código claro: desde reconocer rostros en vivo hasta detectar ataques en logs con machine learning.",
    exploreProjects: "Explorar Proyectos",
    downloadCv: "Descargar CV",
    coinBack: "Volver a mostrar la foto",
    coinFront: "Tocá la foto — tiene una sorpresa",
    photoAlt: "Gianfranco Canciani",
    coinHint: "🪙 tocá la foto",
    terminalTitle: "gc — terminal",
    terminalOpen: "abrir terminal",
    terminalWhoami: "Desarrollador backend y docente de programación.",
    statProjects: "proyectos",
    statDemos: "demos para probar en vivo",
    statTech: "tecnologías y herramientas",
    statTeaching: "instituciones donde enseño",
    tryDemo: "Probar demo",
    viewCode: "Ver código",
    illustration: "ilustración",
    allProjects: (n) => `Ver los ${n} proyectos`,
    methodEyebrow: "Método",
    methodTitle: "Cómo trabajo",
    methodText: "Un ciclo corto y ordenado, para que cada proyecto crezca sin romperse.",
    specialties: "Especialidades Técnicas",
    skills: "Skills & Competencias",
    techSkills: "Skills Técnicas",
    softSkills: "Soft Skills",
    labTitle: "Probá mis proyectos en vivo",
    labText: "No solo capturas: tres de mis proyectos tienen una demo que corre directo en tu navegador, y hay un visualizador de algoritmos.",
    labHow: "Ver cómo funciona cada demo",
    ctaTitle: "¿Hablamos?",
    ctaText: "Escribime y vemos en qué te puedo ayudar.",
    contact: "Contacto",
  },
  en: {
    metaTitle: "Software Developer",
    metaDescription: "Gianfranco Canciani, backend developer and programming teacher in Mendoza, Argentina. Python, Java, React and React Native (mobile apps) projects with live demos.",
    badge: "Software Developer · Teacher",
    hello: "Hi, I'm",
    intro: "I'm a backend developer based in Mendoza, Argentina. I build APIs and web apps with Python (FastAPI), Java (Spring Boot) and React, plus mobile apps with React Native and Expo, and I teach programming at UTN and Instituto Celsius. I enjoy solving real problems with clean code — from recognizing faces live to detecting attacks in logs with machine learning.",
    exploreProjects: "Explore Projects",
    downloadCv: "Download CV",
    coinBack: "Show the photo again",
    coinFront: "Tap the photo — there's a surprise",
    photoAlt: "Gianfranco Canciani",
    coinHint: "🪙 tap the photo",
    terminalTitle: "gc — terminal",
    terminalOpen: "open terminal",
    terminalWhoami: "Backend developer and programming teacher.",
    statProjects: "projects",
    statDemos: "live demos to try",
    statTech: "technologies and tools",
    statTeaching: "institutions where I teach",
    tryDemo: "Try demo",
    viewCode: "View code",
    illustration: "illustration",
    allProjects: (n) => `See all ${n} projects`,
    methodEyebrow: "Method",
    methodTitle: "How I work",
    methodText: "A short, orderly cycle, so every project grows without breaking.",
    specialties: "Technical Expertise",
    skills: "Skills",
    techSkills: "Technical Skills",
    softSkills: "Soft Skills",
    labTitle: "Try my projects live",
    labText: "Not just screenshots: three of my projects have a demo that runs right in your browser, plus an algorithm visualizer.",
    labHow: "See how each demo works",
    ctaTitle: "Shall we talk?",
    ctaText: "Write to me and let's see how I can help.",
    contact: "Contact",
  },
};

export const CV_PATH = "/CV-Gianfranco-Canciani.pdf";

export const socialLinks = [
  { href: "https://github.com/Gianfranco05", icon: FaGithub, hoverClass: "hover:text-white", label: "GitHub" },
  { href: "https://www.linkedin.com/in/gianfranco-canciani-6a5189255", icon: FaLinkedin, hoverClass: "hover:text-white", label: "LinkedIn" },
  { href: "https://instagram.com/gianfranco.c05", icon: FaInstagram, hoverClass: "hover:text-pink-400", label: "Instagram" },
];

// Nodos del grafo del hero. x/y son porcentajes del cuadro; path une cada nodo con la foto.
export const graphNodes = [
  { id: "python", label: "Python", x: 15, y: 14, path: "M15 14H32V50H50", flowDelay: "0s" },
  { id: "java", label: "Java", x: 15, y: 38, path: "M15 38H32V50H50" },
  { id: "postgresql", label: "PostgreSQL", x: 15, y: 62, path: "M15 62H32V50H50", flowDelay: "-1.9s" },
  { id: "docker", label: "Docker", x: 15, y: 86, path: "M15 86H32V50H50" },
  { id: "fastapi", label: "FastAPI", x: 85, y: 14, path: "M85 14H68V50H50" },
  { id: "spring", label: "Spring Boot", x: 85, y: 38, path: "M85 38H68V50H50", flowDelay: "-0.7s" },
  { id: "react", label: "React", x: 85, y: 62, path: "M85 62H68V50H50" },
  { id: "react-native", label: "React Native", x: 85, y: 86, path: "M85 86H68V50H50", flowDelay: "-1.4s" },
  { id: "expo", label: "Expo", x: 50, y: 7, path: "M50 7V50", flowDelay: "-1.1s" },
  { id: "typescript", label: "TypeScript", x: 50, y: 93, path: "M50 93V50", flowDelay: "-0.3s" },
];

export const specialtyCards = [
  {
    id: "fullstack",
    icon: FaCode,
    title: { es: "Desarrollo Fullstack", en: "Fullstack Development" },
    text: {
      es: "Aplicaciones web con React y TypeScript en el frontend, y APIs con Python (FastAPI) y Java (Spring Boot) en el backend. Defino qué tiene que hacer cada parte antes de escribir código, para que el proyecto crezca ordenado.",
      en: "Web apps with React and TypeScript on the frontend and APIs with Python (FastAPI) and Java (Spring Boot) on the backend. I define what each part must do before writing code, so the project grows in an orderly way.",
    },
  },
  {
    id: "mobile",
    icon: FaMobileAlt,
    title: { es: "Apps Mobile", en: "Mobile Apps" },
    text: {
      es: "Aplicaciones para Android con React Native y Expo, conectadas a APIs propias en FastAPI y desarrolladas en TypeScript.",
      en: "Android apps built with React Native and Expo, connected to my own FastAPI backends and written in TypeScript.",
    },
  },
  {
    id: "data-devops",
    icon: FaDatabase,
    title: { es: "Bases de Datos & DevOps", en: "Databases & DevOps" },
    text: {
      es: "Modelado y administración de bases de datos relacionales con MySQL y PostgreSQL. Control de versiones con Git y despliegues containerizados con Docker.",
      en: "Relational database modeling and administration with MySQL and PostgreSQL. Version control with Git and containerized deployments with Docker.",
    },
  },
  {
    id: "automation",
    icon: FaServer,
    title: { es: "Automatización & Sistemas", en: "Automation & Systems" },
    text: {
      es: "Automatización de flujos de trabajo con n8n, sistemas de monitoreo SIEM, y scripting en Python para tareas de integración y análisis de datos.",
      en: "Workflow automation with n8n, SIEM monitoring systems, and Python scripting for integration and data analysis tasks.",
    },
  },
];

export const skillCards = [
  { id: "languages", icon: FaCode, title: { es: "Lenguajes", en: "Languages" }, tags: ["Python", "Java", "TypeScript", "JavaScript"] },
  { id: "backend", icon: FaServer, title: "Backend", tags: ["FastAPI", "Spring Boot", "JPA / Hibernate"] },
  { id: "frontend", icon: FaMobileAlt, title: "Frontend & Mobile", tags: ["React", "React Native", "Expo", "Tailwind CSS", "HTML/CSS"] },
  { id: "databases", icon: FaDatabase, title: { es: "Bases de Datos", en: "Databases" }, tags: ["MySQL", "PostgreSQL", "Elasticsearch"] },
  { id: "tools", icon: FaRocket, title: { es: "Herramientas & DevOps", en: "Tools & DevOps" }, tags: ["Docker", "Git", "n8n", "Grafana"] },
  { id: "methods", icon: FaBook, title: { es: "Metodologías", en: "Methodologies" }, tags: ["Spec-Driven Development", { es: "Ágil / Scrum", en: "Agile / Scrum" }] },
];

// Tecnologías sin las metodologías: alimentan la franja en movimiento y la cifra.
export const technologies = [...new Set(skillCards.filter((c) => c.id !== "methods").flatMap((c) => c.tags))];

export const softSkills = [
  {
    id: "teamwork",
    icon: FaUsers,
    title: { es: "Trabajo en Equipo", en: "Teamwork" },
    text: {
      es: "Colaboración fluida en equipos multidisciplinarios, aportando y aprendiendo de cada miembro.",
      en: "Smooth collaboration in cross-functional teams, contributing to and learning from every member.",
    },
  },
  {
    id: "problem-solving",
    icon: FaBrain,
    title: { es: "Resolución de Problemas", en: "Problem Solving" },
    text: {
      es: "Enfoque analítico para descomponer problemas complejos en soluciones simples y efectivas.",
      en: "An analytical approach to breaking complex problems down into simple, effective solutions.",
    },
  },
  {
    id: "learning",
    icon: FaRocket,
    title: { es: "Aprendizaje Continuo", en: "Continuous Learning" },
    text: {
      es: "Actualización constante en nuevas tecnologías y metodologías para estar siempre a la vanguardia.",
      en: "Always keeping up with new technologies and methodologies.",
    },
  },
  {
    id: "communication",
    icon: FaHandshake,
    title: { es: "Comunicación Efectiva", en: "Clear Communication" },
    text: {
      es: "Como docente, explico conceptos técnicos de forma clara y adaptada a quien escucha: estudiantes, colegas o stakeholders.",
      en: "As a teacher, I explain technical concepts clearly and adapt them to the audience: students, colleagues or stakeholders.",
    },
  },
];

// Cifras calculadas a partir de los datos del sitio (experience.js solo tiene roles docentes).
export const stats = [
  { id: "projects", value: projects.length, labelKey: "statProjects" },
  { id: "demos", value: labDemos.filter((d) => d.status === "available").length, labelKey: "statDemos" },
  { id: "tech", value: technologies.length, labelKey: "statTech" },
  { id: "teaching", value: experience.length, labelKey: "statTeaching" },
];

// Proyectos destacados: nombre y enlaces salen de projects.js; acá va el resumen corto.
const feature = (projectId, labId, mock, chips, summary) => {
  const project = projects.find((p) => p.id === projectId);
  const demo = labDemos.find((d) => d.id === labId);
  return {
    id: projectId,
    mock,
    chips,
    summary,
    name: project.name,
    repoUrl: project.repoUrl,
    demoUrl: project.demoUrl,
    eyebrow: demo.tagline,
  };
};

export const featuredProjects = [
  feature("detector-rostros", "facetrack", "face", ["Python", "FastAPI", "OpenCV", "MediaPipe", "PostgreSQL", "React"], {
    es: "Reconoce personas registradas en tiempo real, gestiona sus datos faciales y registra asistencia de entrada y salida. API en FastAPI con PostgreSQL y dashboard en React + TypeScript.",
    en: "Recognizes registered people in real time, manages their face data and logs check-in and check-out attendance. FastAPI + PostgreSQL API and a React + TypeScript dashboard.",
  }),
  feature("synctune", "synctune", "synctune", ["FastAPI", "React", "TypeScript", "PostgreSQL", "OAuth 2.0", "Docker"], {
    es: "Importás una canción o una playlist entera de YouTube a Spotify, con coincidencias puntuadas por confianza, detección de duplicados y confirmación antes de tocar nada.",
    en: "Import a single song or a whole playlist from YouTube to Spotify, with matches scored by confidence, duplicate detection and confirmation before anything changes.",
  }),
  feature("siem-ml", "siem", "siem", ["Python", "Machine Learning", "n8n", "Elasticsearch", "PostgreSQL", "Grafana"], {
    es: "Mi proyecto de tesis: detecta anomalías en logs de seguridad con machine learning, orquesta flujos con n8n y monitorea en dashboards de Grafana.",
    en: "My thesis project: it detects anomalies in security logs with machine learning, orchestrates workflows with n8n and monitors them on Grafana dashboards.",
  }),
];

// Ciclo "Cómo trabajo". x/y ubican cada paso sobre el trazo con forma de infinito.
export const workSteps = [
  {
    id: "understand",
    x: 25,
    y: 19.3,
    title: { es: "Entender", en: "Understand" },
    text: { es: "Arranco por el problema real y por quién lo tiene.", en: "I start from the real problem and the people who have it." },
  },
  {
    id: "specify",
    x: 25,
    y: 80.7,
    title: { es: "Especificar", en: "Specify" },
    text: {
      es: "Defino qué tiene que hacer cada parte antes de escribir código (Spec-Driven Development).",
      en: "I define what each part must do before writing code (Spec-Driven Development).",
    },
  },
  {
    id: "build",
    x: 50,
    y: 50,
    title: { es: "Construir", en: "Build" },
    text: {
      es: "APIs en FastAPI o Spring Boot, interfaces en React y apps con React Native.",
      en: "APIs in FastAPI or Spring Boot, interfaces in React and apps with React Native.",
    },
  },
  {
    id: "test",
    x: 75,
    y: 19.3,
    title: { es: "Probar", en: "Test" },
    text: {
      es: "Verifico que haga lo acordado, con tests como los de pytest y Vitest en SyncTune.",
      en: "I check that it does what was agreed, with tests like the pytest and Vitest ones in SyncTune.",
    },
  },
  {
    id: "deploy",
    x: 75,
    y: 80.7,
    title: { es: "Desplegar", en: "Deploy" },
    text: {
      es: "Versiono con Git y publico, en contenedores Docker cuando corresponde.",
      en: "I version with Git and ship, in Docker containers when it makes sense.",
    },
  },
];
