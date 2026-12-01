import { CHIP } from "./styles";
import tr from "../../i18n/tr";

// Lista de etiquetas; admite textos simples o bilingües ({ es, en }).
export default function Chips({ items, lang, className = "" }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <li key={tr(item, "es")} className={CHIP}>
          {tr(item, lang)}
        </li>
      ))}
    </ul>
  );
}
