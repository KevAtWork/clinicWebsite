import React from 'react';
import { MapPin } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';

const MILESTONES = [
  {
    year: '1997',
    role: 'M.B.B.S.',
    institution: 'Smt. NHL Municipal Medical College / Gujarat University',
    location: 'Ahmedabad',
  },
  {
    year: '2001',
    role: 'M.D. in Medicine',
    institution: 'B.J. Medical College (BJMC) & Civil Hospital · GMC Reg. G-10961',
    location: 'Ahmedabad',
  },
  {
    year: '2004 – 2006',
    role: 'Assistant Professor of Medicine',
    institution: 'V.S. General Hospital & Smt. NHL Municipal Medical College',
    location: 'Ahmedabad',
  },
  {
    year: '2006 – Present',
    role: 'Director & Senior Consultant Physician',
    institution: 'Shree Maa Krupa Clinic',
    location: 'Rajkot',
  },
];

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-[#f0eee6] py-20 sm:py-24 border-b border-[#dedfd6]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-4 text-left">
            <div className="editorial-kicker mb-4">
              <span className="font-mono text-[11px]">04</span>
              <span className="editorial-kicker-rule" />
              <span>Career Journey</span>
            </div>
            <h2
              id="experience-heading"
              className="font-serif text-[clamp(2.15rem,4vw,3.15rem)] leading-[1.04] font-medium text-[#1f2620]"
            >
              Milestones &amp; <em className="text-[#35483b] font-normal">appointments.</em>
            </h2>
            <p className="mt-4 text-[0.9375rem] leading-[1.7] text-[#555c53]">
              Training rooted in Western India’s premier teaching hospitals, dedicated to families across Rajkot and Saurashtra.
            </p>
          </Reveal>

          <div className="lg:col-span-8 border-t border-[#d4d6cc]">
            {MILESTONES.map((item, idx) => (
              <Reveal
                key={item.year}
                delay={idx * 0.06}
                className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-2 sm:gap-8 py-6 border-b border-[#d4d6cc] items-baseline"
              >
                <span className="font-mono text-[0.85rem] font-semibold text-[#35483b]">
                  {item.year}
                </span>
                <div>
                  <h3 className="font-serif text-[1.5rem] font-medium text-[#1f2620] leading-snug">
                    {item.role}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.875rem] text-[#555c53]">
                    <span>{item.institution}</span>
                    <span className="text-[#b6bdb2] hidden sm:inline">·</span>
                    <span className="inline-flex items-center gap-1 text-[#4f6657] font-medium">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
