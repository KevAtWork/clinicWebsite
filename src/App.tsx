import React, { useState, useEffect } from 'react';
import { Navbar } from './components/ui/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { ExpertiseSection } from './components/sections/ExpertiseSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { PhilosophySection } from './components/sections/PhilosophySection';
import { ClinicSection } from './components/sections/ClinicSection';
import { Footer } from './components/sections/Footer';

const MemoizedHeroSection = React.memo(HeroSection);
const MemoizedAboutSection = React.memo(AboutSection);
const MemoizedExpertiseSection = React.memo(ExpertiseSection);
const MemoizedExperienceSection = React.memo(ExperienceSection);
const MemoizedPhilosophySection = React.memo(PhilosophySection);
const MemoizedClinicSection = React.memo(ClinicSection);
const MemoizedFooter = React.memo(Footer);

export function App() {
  // Active section tracking for navbar
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const sectionIds = ['hero', 'profile', 'expertise', 'experience', 'philosophy', 'clinic'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    // Use IntersectionObserver to avoid scroll event layout thrashing
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          const topId = visible[0].target.id;
          setActiveSection((prev) => (prev !== topId ? topId : prev));
        }
      },
      {
        rootMargin: '-15% 0px -40% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground font-sans overflow-x-hidden">

      {/* Sticky Adaptive Glass Navbar */}
      <Navbar activeSection={activeSection} />

      {/* Main Medical Portfolio Page Flow — 6 High-Impact Sections */}
      <main>
        {/* 01. HERO / DOCTOR IDENTITY */}
        <MemoizedHeroSection />

        {/* 02. PROFESSIONAL PROFILE (Merged Biography, Pedigree & Credentials) */}
        <MemoizedAboutSection />

        {/* 03. AREAS OF EXPERTISE (Compact 4-Card Medical Bento) */}
        <MemoizedExpertiseSection />

        {/* 04. PROFESSIONAL JOURNEY (Concise 4-Milestone Timeline) */}
        <MemoizedExperienceSection />

        {/* 05. CLINICAL PHILOSOPHY (Maximalist Typography Pause) */}
        <MemoizedPhilosophySection />

        {/* 06. CLINIC & CONTACT (Merged Shree Maa Krupa Clinic & Practice Information) */}
        <MemoizedClinicSection />
      </main>

      {/* Minimalist Editorial Footer */}
      <MemoizedFooter />
    </div>
  );
}

export default App;
