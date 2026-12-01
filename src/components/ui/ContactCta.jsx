import { Link } from "react-router-dom";
import { FaDownload } from "react-icons/fa";
import { HiOutlineArrowRight } from "react-icons/hi";
import Reveal from "./Reveal";
import { BTN_PRIMARY, BTN_SECONDARY } from "./styles";
import { CV_PATH, TEXT } from "../../data/home";
import useLang from "../../i18n/useLang";

// Cierre común de las páginas: invitación a contactar y descarga del CV.
export default function ContactCta() {
  const { lang } = useLang();
  const t = TEXT[lang];

  return (
    <section>
      <Reveal className="surface border border-stone-700/70 px-6 py-12 text-center">
        <h2 className="text-3xl lg:text-5xl font-light text-white">{t.ctaTitle}</h2>
        <p className="mt-3 text-stone-400">{t.ctaText}</p>
        <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
          <Link to="/contact" className={BTN_PRIMARY}>
            {t.contact}
            <HiOutlineArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a href={CV_PATH} download className={BTN_SECONDARY}>
            <FaDownload className="w-3.5 h-3.5" />
            {t.downloadCv}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
