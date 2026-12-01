import Hero from "../components/home/Hero";
import PageShell from "../components/ui/PageShell";
import StatsBand from "../components/ui/StatsBand";
import TechMarquee from "../components/home/TechMarquee";
import FeatureProjects from "../components/home/FeatureProjects";
import WorkCycle from "../components/home/WorkCycle";
import SkillGrid from "../components/home/SkillGrid";
import LabBento from "../components/home/LabBento";
import ContactCta from "../components/ui/ContactCta";
import PaperSection from "../components/PaperSection";
import { CONTAINER, SECTION } from "../components/ui/styles";
import { TEXT, stats } from "../data/home";
import useLang from "../i18n/useLang";
import useDocumentMeta from "../i18n/useDocumentMeta";

export default function Home() {
  const { lang } = useLang();
  const t = TEXT[lang];
  useDocumentMeta({ title: t.metaTitle, description: t.metaDescription, home: true });

  return (
    <PageShell>
      <div className={CONTAINER}>
        <Hero t={t} />
      </div>
      <div className="mt-16 sm:mt-24">
        <StatsBand items={stats.map((s) => ({ id: s.id, value: s.value, label: t[s.labelKey] }))} />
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
        <ContactCta />
      </div>
    </PageShell>
  );
}
