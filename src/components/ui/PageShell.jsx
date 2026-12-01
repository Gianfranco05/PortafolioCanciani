// Contenedor de página: fondo con grilla y espacio para el navbar fijo.
export default function PageShell({ children }) {
  return (
    <div id="main-content" className="home-grid min-h-screen bg-stone-950 pt-28 lg:pt-32 pb-24 overflow-hidden">
      {children}
    </div>
  );
}
