import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { doctorProfile } from '../../data/doctorData';
import { getImage } from '../../lib/imageRegistry';
import { GraduationCap, Award, Stethoscope, Building2 } from 'lucide-react';

const credentialsList = [
  {
    icon: GraduationCap,
    label: 'POSTGRADUATE DEGREE',
    title: 'M.D. in Medicine (2001)',
    institution: 'B.J. Medical College (BJMC) & Civil Hospital, Ahmedabad',
  },
  {
    icon: Award,
    label: 'UNDERGRADUATE MEDICINE',
    title: 'M.B.B.S. (1997)',
    institution: 'Smt. NHL Municipal Medical College / Gujarat University',
  },
  {
    icon: Stethoscope,
    label: 'ACADEMIC FACULTY',
    title: 'Former Asst. Professor',
    institution: 'Dept. of Medicine, V.S. General Hospital & NHL MMC (2004–2006)',
  },
  {
    icon: Building2,
    label: 'COUNCIL & SOCIETIES',
    title: 'GMC Reg. G-10961',
    institution: 'Life Member, Association of Physicians of India (API) & ISCCM',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="profile" className="py-24 sm:py-32 relative border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="01 / PROFILE"
          title="Academic Pedigree &"
          serifWord="Clinical Authority"
          subtitle="A comprehensive internal medicine foundation shaped across premier university hospitals and private practice."
        />

        {/* 2-Column Editorial Profile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mt-12 text-left">
          
          {/* Left: Consultation Suite Photograph + Overlapping Collage Stats */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-card border border-border/90 shadow-xl group"
            >
              {/* Archival Catalogue Stamp Bar */}
              <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 z-20 flex items-center justify-between pointer-events-none gap-2">
                <span className="px-2.5 sm:px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-[10px] sm:text-xs font-mono tracking-wider uppercase text-white font-semibold truncate">
                  PLATE NO. 01 • CONSULTATION SUITE
                </span>
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse shrink-0" />
              </div>

              <img
                src={getImage('aboutConsultationOffice')}
                alt="Dr. Samir Prajapati Consultation Suite at Shree Maa Krupa Clinic"
                className="w-full h-full object-cover brightness-[1.04] contrast-[1.04] group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 z-10">
                <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[10px] sm:text-xs font-mono tracking-wider uppercase text-white font-medium mb-1.5 sm:mb-2">
                  ESTABLISHED 2001
                </div>
                <h3 className="text-lg sm:text-2xl font-light font-serif text-white">
                  Shree Maa Krupa Clinic
                </h3>
                <p className="text-xs sm:text-sm font-mono text-neutral-200 mt-1">
                  13 Manhar Plot Corner, Vidyanagar Main Road, Rajkot
                </p>
              </div>
            </motion.div>

            {/* Collage Catalogue Stats Plaque */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-3 p-3.5 sm:p-5 rounded-2xl border border-border/80 bg-card shadow-sm text-center font-mono">
              <div className="space-y-0.5">
                <div className="text-lg sm:text-2xl font-serif text-foreground font-semibold">25+</div>
                <div className="text-[10px] sm:text-xs uppercase text-foreground/80 tracking-wider font-semibold">Years Practice</div>
              </div>
              <div className="border-x border-border/80 px-1 space-y-0.5">
                <div className="text-lg sm:text-2xl font-serif text-foreground font-semibold">40k+</div>
                <div className="text-[10px] sm:text-xs uppercase text-foreground/80 tracking-wider font-semibold">Patients Treated</div>
              </div>
              <div className="space-y-0.5">
                <div className="text-lg sm:text-2xl font-serif text-foreground font-semibold">3</div>
                <div className="text-[10px] sm:text-xs uppercase text-foreground/80 tracking-wider font-semibold">Languages</div>
              </div>
            </div>
          </div>

          {/* Right: Narrative Bio + Collage Catalogue Credential Dossiers */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Biography Narrative */}
            <div className="space-y-4 text-foreground/85 font-light text-base leading-relaxed">
              <p className="text-lg font-serif italic text-foreground leading-relaxed pl-4 border-l-2 border-primary/50">
                "{doctorProfile.philosophy.quote}"
              </p>

              <p>
                Dr. Samir Prajapati earned his postgraduate Master of Medicine (M.D.) from B.J. Medical College and Civil Hospital, Ahmedabad in 2001. Prior to establishing full-time private clinical practice in Rajkot, he served as Assistant Professor of Medicine at V.S. General Hospital &amp; NHL MMC (2004–2006), training physicians and overseeing critical acute medical units.
              </p>

              <p>
                His clinical acumen centers on decisive cardiometabolic risk reversal (Hypertension &amp; Type 2 Diabetes), resolving prolonged fevers of unknown origin (PUO), and long-term rheumatological joint care. Consultations are conducted seamlessly in English, ગુજરાતી, and हिंदी.
              </p>
            </div>

            {/* Catalogue Credential Dossiers (Collage Style) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {credentialsList.map((cred, idx) => {
                const Icon = cred.icon;
                return (
                  <div
                    key={idx}
                    className="group relative rounded-2xl border border-border/90 bg-card hover:border-primary/50 transition-all duration-300 overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-0.5"
                  >
                    {/* Archival Tab Header */}
                    <div className="flex items-center justify-between px-3.5 sm:px-4 py-2 sm:py-2.5 bg-muted/40 border-b border-border/70 text-xs font-mono tracking-wider text-foreground/80 uppercase gap-1">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <Icon className="w-3 h-3 text-primary shrink-0" />
                        <span className="truncate">{cred.label}</span>
                      </div>
                      <span className="font-semibold text-foreground/70 shrink-0">ARCHIVE 0{idx + 1}</span>
                    </div>

                    <div className="p-4 space-y-1 text-left">
                      <div className="text-sm sm:text-base font-serif text-foreground font-medium group-hover:text-primary transition-colors">
                        {cred.title}
                      </div>
                      <div className="text-sm font-mono text-muted-foreground leading-normal">
                        {cred.institution}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
