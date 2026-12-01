import Hero from "../components/home/Hero";
import StatsBand from "../components/home/StatsBand";
import TechMarquee from "../components/home/TechMarquee";
import FeatureProjects from "../components/home/FeatureProjects";
import WorkCycle from "../components/home/WorkCycle";
import SkillGrid from "../components/home/SkillGrid";
import LabBento from "../components/home/LabBento";
import ContactCta from "../components/home/ContactCta";
import PaperSection from "../components/PaperSection";
import { TEXT } from "../data/home";
import useLang from "../i18n/useLang";
import useDocumentMeta from "../i18n/useDocumentMeta";

const CONTAINER = "max-w-6xl mx-auto px-6";
const SECTION = `${CONTAINER} mt-16 sm:mt-24`;

export default function Home() {
  const { lang } = useLang();
  const t = TEXT[lang];
  useDocumentMeta({ title: t.metaTitle, description: t.metaDescription, home: true });

  return (
    <div id="main-content" className="home-grid min-h-screen bg-stone-950 pt-28 lg:pt-32 pb-24 overflow-hidden">
      <div className={CONTAINER}>
        <Hero t={t} />
      </div>
      <div className="mt-16 sm:mt-24">
        <StatsBand t={t} />
      </div>
      <div className="mt-12">
        <TechMarquee />
      </div>
      <div className={SECTION}>
        <FeatureProjects t={t} lang={lang} />
      </div>
      <div className={SECTION}>
        <WorkCycle t={t} lang={lang} />
      </div>
      <div className={SECTION}>
        <SkillGrid t={t} lang={lang} />
      </div>
      <div className={SECTION}>
        <LabBento t={t} lang={lang} />
      </div>
      <div className={CONTAINER}>
        <PaperSection />
      </div>
      <div className={SECTION}>
        <ContactCta t={t} />
      </div>
    </div>
  );
}
