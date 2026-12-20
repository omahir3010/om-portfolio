import HeroSection from '@/components/sections/hero';
import ContactSection from '@/components/sections/contact';
import AboutMeSection from '@/components/sections/about-me';
import SkillsSection from '@/components/sections/skills';
import ExperienceSection from '@/components/sections/experiences';
import CertificationsSection from '@/components/sections/certifications';
import WorkSection from '@/components/sections/work';
import SessionsSection from '@/components/sections/sessions';
import AchievementsSection from '@/components/sections/achievements';

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutMeSection />
      <SkillsSection />
      <ExperienceSection />
      <WorkSection />
      <SessionsSection />
      <CertificationsSection />
      <AchievementsSection />
      <ContactSection />
    </>
  );
}
