import React from 'react';
import { ArrowUpRight, Award, Building2, GraduationCap, Stethoscope } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { doctorProfile } from '@/data/doctorData';

const CREDENTIALS = [
  {
    icon: GraduationCap,
    label: 'Postgraduate Degree',
    title: 'M.D. in Medicine (2001)',
    detail: 'B.J. Medical College (BJMC) & Civil Hospital, Ahmedabad',
  },
  {
    icon: Award,
    label: 'Undergraduate Degree',
    title: 'M.B.B.S. (1997)',
    detail: 'Smt. NHL Municipal Medical College / Gujarat University',
  },
  {
    icon: Stethoscope,
    label: 'Academic Faculty',
    title: 'Former Assistant Professor',
    detail: 'Dept. of Medicine, V.S. General Hospital & NHL MMC (2004–2006)',
  },
  {
    icon: Building2,
    label: 'Medical Registration',
    title: 'GMC Reg. No. G-10961',
    detail: 'Life Member — API (2000), ISCCM (2003) & APR (2007)',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#eeeee7] py-16 sm:py-24 lg:py-28 border-b border-[#dedfd6]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-16 items-start">
          {/* Left column: authentic portrait plate + philosophy card (hidden on mobile to avoid duplicate portrait below Hero) */}
          <Reveal className="hidden lg:block lg:col-span-5 relative">
            <div className="relative max-w-[440px] mx-auto lg:mx-0">
              <div className="relative rounded-[1.5rem] overflow-hidden border border-[#d6dad0] bg-gradient-to-b from-[#e4e9e1] to-[#d6ddd2] pt-8 px-6 shadow-editorial">
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-[#35483b] mb-3">
                  <span>Physician Profile</span>
                  <span>GMC G-10961</span>
                </div>
                <img
                  src="/images/dr_samir_transparent.png"
                  alt="Portrait of Dr. Samir Prajapati, Consultant Physician in Internal Medicine, Rajkot"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto max-h-[430px] object-contain object-bottom mx-auto select-none"
                />
              </div>

              {/* Overlapping editorial note card */}
              <div className="relative sm:absolute sm:-right-6 sm:-bottom-7 mt-4 sm:mt-0 max-w-full sm:max-w-[270px] rounded-xl bg-[#fffefa] border border-[#dedfd6] p-5 shadow-card-soft">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4f6657]">
                  A personal approach
                </p>
                <p className="mt-2 font-serif text-[1.25rem] leading-[1.25] text-[#1f2620]">
                  Good medicine begins with listening, and always leaves room for questions.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right column: editorial biography & credentials */}
          <Reveal className="lg:col-span-7 text-left sm:pt-2" delay={0.08}>
            <div className="editorial-kicker mb-4">
              <span className="font-mono text-[11px]">01</span>
              <span className="editorial-kicker-rule" />
              <span>About the Doctor</span>
            </div>

            <h2
              id="about-heading"
              className="font-serif text-[clamp(2.35rem,4.5vw,3.65rem)] leading-[1.03] font-medium text-[#1f2620]"
            >
              Academic rigor, <em className="text-[#35483b] font-normal">personal care.</em>
            </h2>

            <p className="mt-5 text-[1.02rem] leading-[1.75] text-[#454c44] max-w-2xl">
              Dr. Samir Prajapati completed his postgraduate Doctorate in Medicine (M.D.) from
              B.J. Medical College and Civil Hospital, Ahmedabad in 2001. Before building his
              long-standing practice in Rajkot, he served as Assistant Professor of Medicine at
              V.S. General Hospital &amp; Smt. NHL Municipal Medical College (2004–2006).
            </p>

            <blockquote className="mt-7 pl-5 border-l-2 border-[#718477] max-w-2xl">
              <p className="font-serif italic text-[1.35rem] sm:text-[1.5rem] leading-[1.3] text-[#1f2620]">
                “{doctorProfile.philosophy.quote}”
              </p>
              <footer className="mt-2 text-[0.8125rem] text-[#5c635a]">
                — Dr. Samir Prajapati · English, ગુજરાતી &amp; हिंदी
              </footer>
            </blockquote>

            {/* Clean credentials grid */}
            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CREDENTIALS.map((cred) => {
                const Icon = cred.icon;
                return (
                  <div
                    key={cred.title}
                    className="rounded-xl bg-[#fffefa] border border-[#dedfd6] p-5 transition-all duration-300 hover:border-[#4f6657]/45 hover:-translate-y-0.5 hover:shadow-card-soft"
                  >
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4f6657]">
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{cred.label}</span>
                    </div>
                    <h3 className="mt-2.5 font-serif text-[1.3rem] font-semibold text-[#1f2620] leading-snug">
                      {cred.title}
                    </h3>
                    <p className="mt-1 text-[0.875rem] leading-[1.55] text-[#555c53]">
                      {cred.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-[#35483b] hover:text-[#1f2620] transition-colors group"
              >
                <span>View clinic timings &amp; directions</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
