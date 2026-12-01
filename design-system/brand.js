// Nombre visible en las vistas locales del sistema de diseño y en los bocetos.
const BRAND_NAME = "Gianfranco Canciani";
document.querySelectorAll("[data-brand-name]").forEach((el) => {
  el.textContent = BRAND_NAME;
});
// ?theme=paper permite revisar el modo papel.
if (new URLSearchParams(location.search).get("theme") === "paper") {
  document.documentElement.dataset.theme = "paper";
}
