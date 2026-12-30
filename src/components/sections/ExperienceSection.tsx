import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { MapPin } from 'lucide-react';

const milestones = [
  {
    year: '1997',
    role: 'Bachelor of Medicine & Surgery (M.B.B.S.)',
    institution: 'Smt. NHL Municipal Medical College / Gujarat University',
    location: 'Ahmedabad',
  },
  {
    year: '2001',
    role: 'Doctor of Medicine (M.D. in Internal Medicine)',
    institution: 'B.J. Medical College (BJMC) & Civil Hospital',
    location: 'Ahmedabad',
  },
  {
    year: '2004 – 2006',
    role: 'Assistant Professor of Medicine',
    institution: 'V.S. General Hospital & Smt. NHL MMC',
    location: 'Ahmedabad',
  },
  {
    year: '2007 – Present',
    role: 'Director & Chief Consultant Physician',
    institution: 'Shree Maa Krupa Clinic',
    location: 'Rajkot',
  },
];

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-24 sm:py-32 border-t border-border relative bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <SectionHeading
          number="03 / PROFESSIONAL JOURNEY"
          title="Career Milestones &"
          serifWord="Appointments"
          subtitle="A clear chronological timeline of academic appointments and private hospital practice."
          className="text-left"
        />

        {/* Minimalist 4-Step Timeline */}
        <div className="relative mt-12 border-l border-border pl-6 sm:pl-8 ml-2 sm:ml-4 space-y-10">
          {milestones.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="relative group"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-primary bg-background group-hover:scale-125 transition-transform" />

              {/* Content */}
              <div className="space-y-1.5">
                <span className="text-sm font-mono font-bold text-foreground px-2.5 py-0.5 rounded border border-border bg-card shadow-xs">
                  {item.year}
                </span>

                <h3 className="text-lg sm:text-xl font-serif text-foreground font-normal pt-1.5">
                  {item.role}
                </h3>

                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-mono text-muted-foreground">
                  <span>{item.institution}</span>
                  <span className="hidden sm:inline">•</span>
                  <span className="flex items-center gap-1 shrink-0">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    {item.location}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
