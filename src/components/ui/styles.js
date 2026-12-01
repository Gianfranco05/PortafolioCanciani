// Clases compartidas por todas las páginas (mismo lenguaje visual que el Inicio).
export const CONTAINER = "max-w-6xl mx-auto px-6";
export const SECTION = `${CONTAINER} mt-16 sm:mt-24`;

export const EYEBROW = "ui-label text-xs uppercase tracking-[0.14em] text-stone-400";
export const CHIP = "surface rounded border border-stone-700/70 px-2.5 py-1 font-mono text-xs text-stone-400";

// Grilla de celdas separadas por una línea de 1px: cada celda lleva la clase "surface".
export const CELLS = "grid gap-px border border-stone-700/70 bg-stone-700/70";

export const BTN_PRIMARY =
  "btn-shine group inline-flex items-center justify-center gap-2 rounded bg-stone-100 hover:bg-white px-5 py-3 text-sm font-semibold text-stone-950 transition-colors disabled:opacity-50 disabled:cursor-not-allowed";
export const BTN_SECONDARY =
  "inline-flex items-center justify-center gap-2 rounded border border-stone-600 hover:border-stone-300 px-5 py-3 text-sm font-semibold text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-stone-600";
export const BTN_SQUARE =
  "inline-flex h-11 w-11 items-center justify-center rounded border border-stone-600 hover:border-stone-300 text-stone-300 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-stone-600";

// Botones de selección (filtros, algoritmos, ejemplos).
export const toggleClass = (active) =>
  `rounded border px-3 py-2 font-mono text-xs text-left transition-colors ${
    active ? "bg-stone-100 text-stone-950 border-stone-100" : "surface text-stone-300 border-stone-700/70 hover:border-stone-400 hover:text-white"
  }`;

export const inputClass = (invalid = false) =>
  `w-full rounded border bg-stone-950 px-4 py-3 text-sm text-white placeholder:text-stone-600 transition-colors focus:outline-none focus:ring-1 ${
    invalid ? "border-red-500 focus:border-red-500 focus:ring-red-500" : "border-stone-700 focus:border-stone-400 focus:ring-stone-400"
  }`;
