import React, { useEffect, useState } from 'react';
import { SiteHeader } from './components/ui/SiteHeader';
import { MobileActionBar } from './components/ui/MobileActionBar';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { ExpertiseSection } from './components/sections/ExpertiseSection';
import { ValuesSection } from './components/sections/ValuesSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { FAQSection } from './components/sections/FAQSection';
import { ClinicSection } from './components/sections/ClinicSection';
import { SiteFooter } from './components/sections/SiteFooter';

export function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sectionIds = [
      'home',
      'about',
      'specialties',
      'approach',
      'experience',
      'reviews',
      'faq',
      'contact',
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          const id = visible[0].target.id;
          const mapped = id === 'experience' ? 'approach' : id;
          setActiveSection((prev) => (prev !== mapped ? mapped : prev));
        }
      },
      {
        rootMargin: '-18% 0px -45% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#f7f6f0] text-[#1f2620] font-sans overflow-x-clip">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <SiteHeader activeSection={activeSection} />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ExpertiseSection />
        <ValuesSection />
        <ExperienceSection />
        <TestimonialsSection />
        <FAQSection />
        <ClinicSection />
      </main>

      <SiteFooter />
      <MobileActionBar />
    </div>
  );
}

export default App;
