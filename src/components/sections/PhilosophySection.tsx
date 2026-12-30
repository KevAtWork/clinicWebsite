import React from 'react';
import { motion } from 'framer-motion';
import { AnimatedTextCycle } from '../ui/typography';

export const PhilosophySection: React.FC = () => {
  return (
    <section id="philosophy" className="py-24 sm:py-32 border-t border-border relative overflow-hidden bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        
        {/* Kinetic Word Cycle */}
        <div className="inline-flex items-center gap-2 sm:gap-3 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full border border-border bg-card text-xs sm:text-sm font-mono tracking-wider uppercase text-muted-foreground shadow-xs">
          <span>Approach •</span>
          <AnimatedTextCycle
            words={['LISTEN.', 'UNDERSTAND.', 'DIAGNOSE.', 'CARE.']}
            interval={2800}
            wordClassName="text-foreground font-semibold tracking-wider"
          />
        </div>

        {/* Maximalist Typographic Statement */}
        <div className="py-4 sm:py-6 max-w-4xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-[clamp(1.75rem,5vw,4.2rem)] font-light font-serif text-foreground tracking-[-0.03em] leading-[1.14]"
          >
            In internal medicine, a patient’s <span className="italic">story</span> is the most <span className="italic">vital</span> <span className="italic">instrument</span>.
          </motion.h2>
        </div>

        {/* Quiet Credit */}
        <p className="text-sm sm:text-base font-mono uppercase tracking-[0.18em] text-muted-foreground font-medium">
          Dr. Samir Prajapati • Shree Maa Krupa Clinic
        </p>

      </div>
    </section>
  );
};
