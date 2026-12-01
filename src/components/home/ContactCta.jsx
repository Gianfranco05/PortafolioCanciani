import { Link } from "react-router-dom";
import { FaDownload } from "react-icons/fa";
import { HiOutlineArrowRight } from "react-icons/hi";
import Reveal from "./Reveal";
import { CV_PATH } from "../../data/home";

export default function ContactCta({ t }) {
  return (
    <section>
      <Reveal className="surface border border-stone-700/70 px-6 py-12 text-center">
        <h2 className="text-3xl lg:text-5xl font-light text-white">{t.ctaTitle}</h2>
        <p className="mt-3 text-stone-400">{t.ctaText}</p>
        <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
          <Link
            to="/contact"
            className="btn-shine group inline-flex items-center justify-center gap-2 rounded bg-stone-100 hover:bg-white px-5 py-3 text-sm font-semibold text-stone-950 transition-colors"
          >
            {t.contact}
            <HiOutlineArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href={CV_PATH}
            download
            className="inline-flex items-center justify-center gap-2 rounded border border-stone-600 hover:border-stone-300 px-5 py-3 text-sm font-semibold text-white transition-colors"
          >
            <FaDownload className="w-3.5 h-3.5" />
            {t.downloadCv}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
