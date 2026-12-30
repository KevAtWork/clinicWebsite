import React from 'react';
import { motion } from 'framer-motion';
import { medicalStatistics } from '../../data/doctorData';
import { StatsCounter } from '../ui/StatsCounter';
import { GraduationCap, Briefcase, Stethoscope, Building2 } from 'lucide-react';

const credentials = [
  {
    icon: GraduationCap,
    label: 'EDUCATION',
    primary: 'MD (Internal Medicine) • MBBS',
    secondary: 'B.J. Medical College (BJMC) & NHL MMC, Gujarat',
  },
  {
    icon: Briefcase,
    label: 'EXPERIENCE',
    primary: '25+ Years Dedicated Practice',
    secondary: 'Academic Hospital Medicine & Private Clinical Practice',
  },
  {
    icon: Stethoscope,
    label: 'SPECIALIZATION',
    primary: 'Senior Consultant Physician',
    secondary: 'Hypertension, Diabetes, Rheumatology & Fevers',
  },
  {
    icon: Building2,
    label: 'PRACTICE',
    primary: 'Shree Maa Krupa Clinic',
    secondary: 'Vidyanagar Main Road, Rajkot (Reg. G-10961)',
  },
];

export const StatsSection: React.FC = () => {
  return (
    <section id="credentials" className="border-y border-white/10 bg-black/60 backdrop-blur-md relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        
        {/* Tier 1: 4-Col Credential Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-12 border-b border-white/10">
          {credentials.map((cred, idx) => {
            const Icon = cred.icon;
            return (
              <motion.div
                key={cred.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="flex items-start gap-3.5 p-4 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
              >
                <div className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.05] flex items-center justify-center shrink-0 text-white">
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <div className="space-y-1 text-left">
                  <span className="text-xs sm:text-sm font-mono tracking-wider uppercase text-neutral-300 font-semibold block">
                    {cred.label}
                  </span>
                  <div className="text-sm sm:text-base font-serif font-normal text-white leading-snug">
                    {cred.primary}
                  </div>
                  <div className="text-xs sm:text-sm font-mono text-neutral-300 leading-normal">
                    {cred.secondary}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Tier 2: Verified Statistical Counters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8 pt-10 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {medicalStatistics.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`flex flex-col ${idx !== 0 ? 'sm:pl-8 pt-6 sm:pt-0' : ''}`}
            >
              <StatsCounter
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                subtext={stat.subtext}
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
