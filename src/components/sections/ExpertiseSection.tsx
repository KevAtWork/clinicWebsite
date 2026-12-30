import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { getImage } from '../../lib/imageRegistry';
import { CheckCircle2, ArrowUpRight, Activity, ShieldCheck, Thermometer, Stethoscope } from 'lucide-react';

interface SpecializationCard {
  number: string;
  category: string;
  badge: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  description: string;
  protocols: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const specializations: SpecializationCard[] = [
  {
    number: '01',
    category: 'CARDIOMETABOLIC MEDICINE',
    badge: 'Primary Clinical Focus',
    title: 'Hypertension & Type 2 Diabetes Mellitus',
    subtitle: 'LIFESTYLE DISEASE REVERSAL & ORGAN DEFENSE',
    imageUrl: getImage('expertiseMetabolic'),
    description: 'Longitudinal management of essential hypertension, refractory metabolic syndrome, and Type 2 Diabetes to safeguard long-term cardiovascular, renal, and neurological health.',
    protocols: [
      'Individualized glycemic targets & careful insulin titration',
      'Refractory & secondary hypertension diagnostic workup',
      'Targeted microvascular (kidney & retina) organ defense',
    ],
    icon: Activity,
  },
  {
    number: '02',
    category: 'RHEUMATOLOGY & AUTOIMMUNE CARE',
    badge: 'Joint Preservation',
    title: 'Rheumatological & Chronic Arthritis Care',
    subtitle: 'AUTOIMMUNE DIFFERENTIAL & PAIN RESOLUTION',
    imageUrl: getImage('expertiseRheumatology'),
    description: 'Early differential diagnosis and evidence-grounded therapeutic regimens for Rheumatoid Arthritis, Gout, Ankylosing Spondylitis, and systemic autoimmune arthropathies.',
    protocols: [
      'Early serological profiling (Anti-CCP, RA factor, ANA kinetics)',
      'Targeted uric acid suppression in recurrent gouty flares',
      'Long-term biological and DMARD therapy monitoring',
    ],
    icon: ShieldCheck,
  },
  {
    number: '03',
    category: 'INFECTIOUS PATHOLOGY',
    badge: 'Acute Clinical Workup',
    title: 'Complex Fevers & Pyrexia of Unknown Origin',
    subtitle: 'SYSTEMATIC PUO WORKUPS & TROPICAL MEDICINE',
    imageUrl: getImage('expertiseInfectious'),
    description: 'Disciplined diagnostic evaluation for prolonged fevers of unknown origin (PUO), high-risk Dengue platelet monitoring, Malaria, and acute tropical infectious conditions.',
    protocols: [
      'Algorithmic fever trajectory tracking & biomarker analysis',
      'Serial hematocrit and critical-phase platelet vigilance',
      'Judicious, culture-guided antimicrobial stewardship',
    ],
    icon: Thermometer,
  },
  {
    number: '04',
    category: 'DIAGNOSTIC ACUMEN',
    badge: 'Clinical Core',
    title: 'Comprehensive Examination & Second Opinions',
    subtitle: 'BEDSIDE INVESTIGATION & EVIDENCE PARTNERSHIP',
    imageUrl: getImage('philosophyListening'),
    description: 'Meticulous physical examination, detailed historical medical review, and multi-system synthesis before recommending invasive diagnostic tests or hospital admission.',
    protocols: [
      'Unhurried physical examination & cardiovascular auscultation',
      'Multi-system medication reconciliation & adverse interaction check',
      'Empathetic consultations in English, ગુજરાતી, and हिंदी',
    ],
    icon: Stethoscope,
  },
];

export const ExpertiseSection: React.FC = () => {
  return (
    <section id="expertise" className="py-24 sm:py-32 border-t border-border relative bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <SectionHeading
          number="02 / CLINICAL SPECIALIZATIONS"
          title="Disciplined Internal"
          serifWord="Medicine"
          subtitle="A structured 4-pillar clinical framework dedicated to chronic disease reversal, infectious diagnosis, and rheumatological care."
        />

        {/* 
          EDITORIAL COLLAGE CATALOGUE
          Asymmetrical, layered lookbook cards with archival indexing, 
          tactile stamps, varied proportions, and high-impact visual depth.
        */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mt-14">
          {specializations.map((spec, idx) => {
            const Icon = spec.icon;
            // Create an asymmetrical catalogue collage rhythm:
            // Item 0: 7 cols (featured wide dossier)
            // Item 1: 5 cols (tall editorial card)
            // Item 2: 5 cols (acute diagnostic dossier)
            // Item 3: 7 cols (broad bedside consultation plate)
            const colSpan = idx === 0 || idx === 3 ? 'lg:col-span-7' : 'lg:col-span-5';

            return (
              <motion.article
                key={spec.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.65, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className={`${colSpan} group relative rounded-3xl border border-border/90 bg-card hover:border-primary/50 transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1`}
              >
                {/* Catalogue Header Strip / Archival Index Tab */}
                <div className="flex items-start sm:items-center justify-between px-4 sm:px-6 py-3.5 bg-muted/40 border-b border-border text-xs sm:text-sm font-mono tracking-wider text-muted-foreground uppercase gap-2 flex-wrap">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                    <span className="font-semibold text-foreground shrink-0">CAT. {spec.number}</span>
                    <span className="text-border shrink-0">•</span>
                    <span className="text-foreground/80 truncate">{spec.category}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-card border border-border font-semibold text-xs text-primary shadow-2xs shrink-0 whitespace-nowrap">
                    {spec.badge}
                  </span>
                </div>

                {/* Photo Plate with Collage Frame */}
                <div className="relative p-5 pb-0">
                  <div className="relative h-56 sm:h-64 w-full rounded-2xl overflow-hidden border border-border/80 bg-muted shadow-inner">
                    <img
                      src={spec.imageUrl}
                      alt={spec.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover brightness-[1.03] contrast-[1.03] group-hover:scale-105 group-hover:brightness-[1.08] transition-all duration-700 ease-out"
                    />
                    {/* Legibility gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                    {/* Floating Archival Stamp Pill */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-xs font-mono tracking-wider uppercase text-white font-semibold shadow-xs">
                        <Icon className="w-3.5 h-3.5 text-primary" />
                        <span>ARCHIVE SPECIMEN</span>
                      </span>
                    </div>

                    {/* Title overlay on photo */}
                    <div className="absolute bottom-4 left-5 right-5 z-10">
                      <div className="text-xs sm:text-sm font-mono tracking-wider uppercase text-neutral-200 font-semibold mb-1">
                        {spec.subtitle}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-serif font-light text-white leading-snug">
                        {spec.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Catalogue Content Body & Field Protocols */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                  <p className="text-sm font-light text-foreground/85 leading-relaxed">
                    {spec.description}
                  </p>

                  {/* Structured Clinical Field Protocols Checklist */}
                  <div className="space-y-2.5 pt-4 border-t border-border/80 bg-muted/20 -mx-6 sm:-mx-7 -mb-6 sm:-mb-7 p-6 sm:p-7">
                    <div className="flex items-center justify-between text-xs font-mono tracking-wider uppercase text-muted-foreground font-semibold pb-1 border-b border-border/60">
                      <div className="flex items-center gap-1.5">
                        <Icon className="w-3.5 h-3.5 text-primary" />
                        <span className="font-semibold text-foreground">CLINICAL PROTOCOLS</span>
                      </div>
                      <span>VOL. 0{idx + 1}</span>
                    </div>

                    <div className="space-y-2 pt-1">
                      {spec.protocols.map((protocol, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-2.5 text-sm font-mono text-foreground/90">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span className="leading-snug">{protocol}</span>
                        </div>
                      ))}
                    </div>

                    {/* Bottom Action Hint */}
                    <div className="pt-3.5 mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-border/60 text-xs sm:text-sm font-mono">
                      <span className="text-muted-foreground">
                        Consultation at Shree Maa Krupa Clinic
                      </span>
                      <a
                        href="#clinic"
                        className="inline-flex items-center gap-1.5 text-primary hover:text-foreground font-semibold transition-colors cursor-pointer group/link self-start sm:self-auto"
                      >
                        <span>Visiting Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
