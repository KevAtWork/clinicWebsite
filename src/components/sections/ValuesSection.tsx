import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';

const PILLARS = [
  {
    number: '01',
    title: 'Unhurried Clinical Listening',
    text: 'Every patient story guides the diagnosis — making deliberate time for questions, prior reports, and family context.',
  },
  {
    number: '02',
    title: 'Evidence Over Over-Testing',
    text: 'Focused examinations and purposeful investigations so patients receive clarity without unnecessary procedures.',
  },
  {
    number: '03',
    title: 'Clear, Multilingual Guidance',
    text: 'Diagnoses, prescriptions, and diet advice explained plainly in English, ગુજરાતી (Gujarati), and हिंदी (Hindi).',
  },
];

export const ValuesSection: React.FC = () => {
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="relative overflow-hidden bg-[#35483b] text-[#f5f4ee] py-20 sm:py-28"
    >
      {/* Subtle concentric hairline rings positioned safely in bottom-left background */}
      <div
        className="pointer-events-none absolute -bottom-56 -left-44 w-[520px] h-[520px] rounded-full border border-[#eef3ea] opacity-10"
        aria-hidden="true"
      >
        <span className="absolute inset-12 rounded-full border border-[#eef3ea]" />
        <span className="absolute inset-24 rounded-full border border-[#eef3ea]" />
        <span className="absolute inset-36 rounded-full border border-[#eef3ea]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left editorial statement */}
          <Reveal className="lg:col-span-6 text-left">
            <div className="inline-flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-[#d4ddd2] mb-5">
              <span className="font-mono text-[11px]">03</span>
              <span className="w-7 h-px bg-[#8ea090]" />
              <span>Clinical Philosophy</span>
            </div>

            <h2
              id="approach-heading"
              className="font-serif text-[clamp(2.45rem,4.8vw,3.9rem)] leading-[1.03] font-normal text-[#f7f6f0]"
            >
              In internal medicine, a patient’s{' '}
              <em className="text-[#c9d6c8]">story</em> is the most vital instrument.
            </h2>

            <p className="mt-6 max-w-md text-[0.98rem] leading-[1.75] text-[#d5ddd3]">
              Twenty-five years of clinical practice shaped a quiet conviction: lasting health
              outcomes begin with careful listening, honest communication, and consistent follow-up.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 text-[0.9rem] font-semibold text-[#f5f4ee] hover:text-[#c9d6c8] transition-colors group"
            >
              <span>Plan your visit</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
          </Reveal>

          {/* Right numbered pillars */}
          <div className="lg:col-span-6 border-t border-[#eef3ea]/20">
            {PILLARS.map((pillar, index) => (
              <Reveal
                key={pillar.number}
                delay={index * 0.08}
                className="grid grid-cols-[36px_1fr_20px] gap-4 py-7 border-b border-[#eef3ea]/20 items-start"
              >
                <span className="font-serif text-[1.1rem] text-[#bfd0bf] pt-1">
                  {pillar.number}
                </span>
                <div>
                  <h3 className="font-serif text-[1.55rem] font-normal text-[#f7f6f0] leading-tight">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[0.92rem] leading-[1.65] text-[#d1d9cf]">
                    {pillar.text}
                  </p>
                </div>
                <Check className="w-4 h-4 text-[#bfd0bf] mt-2 shrink-0" aria-hidden="true" />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;
