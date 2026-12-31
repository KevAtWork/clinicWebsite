import React from 'react';
import {
  Activity,
  ArrowUpRight,
  Check,
  ShieldCheck,
  Stethoscope,
  Thermometer,
  Wind,
} from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';

interface SpecialtyItem {
  number: string;
  tag: string;
  title: string;
  description: string;
  conditions: string[];
  icon: React.ComponentType<{ className?: string }>;
  spanClass: string;
}

const SPECIALTIES: SpecialtyItem[] = [
  {
    number: '01',
    tag: 'Primary Clinical Focus',
    title: 'Diabetes, Hypertension & Cardiometabolic Care',
    description:
      'Longitudinal management of blood pressure, Type 2 diabetes, cholesterol, and thyroid imbalances tailored to everyday Gujarati dietary patterns.',
    conditions: [
      'Type 2 Diabetes & HbA1c optimization',
      'Refractory & essential hypertension',
      'Kidney & cardiovascular risk screening',
      'Hypo- & hyperthyroidism stabilization',
    ],
    icon: Activity,
    spanClass: 'lg:col-span-7',
  },
  {
    number: '02',
    tag: 'Diagnostic Edge',
    title: 'Rheumatology & Joint Disorders',
    description:
      'Early immunologic differentiation and targeted long-term therapy for swollen joints, morning stiffness, elevated uric acid, and spinal pain.',
    conditions: [
      'Rheumatoid Arthritis & DMARD therapy',
      'Acute & chronic Gout',
      'Ankylosing Spondylitis & back pain',
    ],
    icon: ShieldCheck,
    spanClass: 'lg:col-span-5',
  },
  {
    number: '03',
    tag: 'Acute Workup',
    title: 'Infectious Diseases & Complex Fevers (PUO)',
    description:
      'Disciplined bedside evaluation, serial platelet monitoring, and culture-guided treatment for tropical fevers and unexplained prolonged illness.',
    conditions: [
      'Dengue, Malaria & Chikungunya',
      'Typhoid & Brucellosis workup',
      'Pyrexia of Unknown Origin (PUO)',
    ],
    icon: Thermometer,
    spanClass: 'lg:col-span-5',
  },
  {
    number: '04',
    tag: 'Multi-System Medicine',
    title: 'Respiratory, Gastrointestinal & Adult Health',
    description:
      'Comprehensive evaluation for chronic airway disorders, pneumonia, digestive and hepatic conditions, medication reconciliation, and second opinions.',
    conditions: [
      'Bronchial Asthma, COPD & Pneumonia',
      'Jaundice, Hepatitis & GI infections',
      'Preventive adult health audits (35+)',
      'Elderly multi-morbidity coordination',
    ],
    icon: Wind,
    spanClass: 'lg:col-span-7',
  },
];

export const ExpertiseSection: React.FC = () => {
  return (
    <section
      id="specialties"
      aria-labelledby="specialties-heading"
      className="bg-[#f7f6f0] py-20 sm:py-28 border-b border-[#dedfd6]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Heading row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <Reveal>
            <div className="editorial-kicker mb-4">
              <span className="font-mono text-[11px]">02</span>
              <span className="editorial-kicker-rule" />
              <span>Specialties &amp; Conditions</span>
            </div>
            <h2
              id="specialties-heading"
              className="font-serif text-[clamp(2.35rem,4.6vw,3.75rem)] leading-[1.02] font-medium text-[#1f2620]"
            >
              Disciplined internal <em className="text-[#35483b] font-normal">medicine.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="max-w-sm">
            <p className="text-[0.9375rem] leading-[1.7] text-[#555c53]">
              Clear, evidence-based consultations covering acute infections, chronic lifestyle
              conditions, and multi-system diagnostics for adults and seniors across Rajkot.
            </p>
          </Reveal>
        </div>

        {/* Asymmetric editorial bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {SPECIALTIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.number} delay={idx * 0.06} className={item.spanClass}>
                <article className="h-full rounded-2xl bg-[#fffefa] border border-[#dedfd6] p-6 sm:p-8 flex flex-col justify-between shadow-card-soft transition-all duration-300 hover:border-[#4f6657]/50 hover:-translate-y-0.5 hover:shadow-card-hover">
                  <div>
                    {/* Top index bar */}
                    <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#ecece4]">
                      <div className="flex items-center gap-3">
                        <span className="w-10 h-10 rounded-full bg-[#e7ebe3] text-[#35483b] inline-flex items-center justify-center shrink-0">
                          <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[12px] font-medium text-[#4f6657]">
                          {item.number}
                        </span>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#f4f5f0] border border-[#dfe3da] text-[11px] font-semibold uppercase tracking-[0.1em] text-[#4f6657] whitespace-nowrap">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="mt-6 font-serif text-[1.7rem] sm:text-[1.9rem] leading-[1.12] font-medium text-[#1f2620]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-[0.95rem] leading-[1.68] text-[#4c544b]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#ecece4]">
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                      {item.conditions.map((cond) => (
                        <li
                          key={cond}
                          className="flex items-start gap-2.5 text-[0.875rem] text-[#333a33]"
                        >
                          <Check className="w-4 h-4 text-[#4f6657] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{cond}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Calm consultation footnote */}
        <Reveal delay={0.12} className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl bg-[#eeeee7] border border-[#dedfd6] px-6 py-4">
          <div className="flex items-center gap-3 text-[0.9rem] text-[#3f4740]">
            <Stethoscope className="w-4 h-4 text-[#35483b] shrink-0" aria-hidden="true" />
            <span>
              In-clinic consultations &amp; teleconsultations available for established or outstation patients.
            </span>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-[#35483b] hover:text-[#1f2620] whitespace-nowrap shrink-0 transition-colors"
          >
            <span>Visit Shree Maa Krupa Clinic</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
};

export default ExpertiseSection;
