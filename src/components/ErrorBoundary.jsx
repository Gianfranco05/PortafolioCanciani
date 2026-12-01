import { Component } from "react";
import { FaExclamationTriangle, FaRedo } from "react-icons/fa";
import { BTN_PRIMARY } from "./ui/styles";

const TEXT = {
  es: {
    title: "Algo salió mal",
    text: "Ocurrió un error inesperado al renderizar esta sección. Ya lo registramos para revisarlo.",
    reload: "Recargar página",
  },
  en: {
    title: "Something went wrong",
    text: "An unexpected error occurred while rendering this section. We've logged it for review.",
    reload: "Reload page",
  },
};

// Un class component no puede usar hooks: se lee el idioma desde <html lang>, que mantiene LanguageProvider.
const currentLang = () => (document.documentElement.lang === "en" ? "en" : "es");

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error capturado por ErrorBoundary:", error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      const t = TEXT[currentLang()];
      return (
        <div id="main-content" className="home-grid flex min-h-screen items-center justify-center bg-stone-950 px-6 py-24">
          <div className="surface w-full max-w-md overflow-hidden rounded-lg border border-stone-700/70">
            <p className="border-b border-stone-700/70 px-4 py-3 font-mono text-xs text-stone-400">error</p>
            <div role="alert" className="flex flex-col items-center px-6 py-10 text-center">
              <FaExclamationTriangle aria-hidden="true" className="mb-5 text-4xl text-amber-400" />
              <h2 className="mb-3 text-2xl font-semibold text-white">{t.title}</h2>
              <p className="mb-8 leading-relaxed text-stone-400">{t.text}</p>
              <button type="button" onClick={this.handleReload} className={BTN_PRIMARY}>
                <FaRedo aria-hidden="true" />
                {t.reload}
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
