import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, MapPin, Navigation, Phone, ShieldCheck } from 'lucide-react';
import { clinicInfo, doctorProfile } from '@/data/doctorData';

const DIRECTIONS_URL = 'https://maps.google.com/maps?cid=5709935782097990968';

const TRUST_ITEMS = [
  { value: '25+ Years', label: 'Clinical Experience' },
  { value: 'GMC G-10961', label: 'Registered Physician' },
  { value: 'EN · ગુજરાતી · हिंदी', label: 'Languages Spoken' },
];

export const HeroSection: React.FC = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative bg-[#f7f6f0] overflow-x-clip border-b border-[#dedfd6]/70"
    >
      {/* Subtle ambient paper wash */}
      <div
        className="pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(113,132,119,0.16) 0%, rgba(231,235,227,0.08) 48%, rgba(247,246,240,0) 75%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left editorial copy column */}
          <div className="lg:col-span-7 text-left">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex flex-wrap items-center gap-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-[#4f6657] mb-5 sm:mb-6"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e7ebe3] border border-[#d0d8cb] text-[#35483b]">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                MBBS, MD (Medicine) · 25+ Years Experience
              </span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
              className="font-serif font-medium text-[#1f2620] text-[clamp(2.8rem,6.4vw,5.25rem)] leading-[0.98] tracking-[-0.03em]"
            >
              {doctorProfile.name}
              <span className="block italic font-normal text-[#35483b] text-[clamp(1.85rem,4vw,3.15rem)] mt-2.5 leading-[1.08]">
                Care grounded in clinical precision &amp; listening.
              </span>
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
              className="mt-6 max-w-xl text-[1.025rem] sm:text-[1.08rem] leading-[1.7] text-[#485047]"
            >
              Senior Consultant Physician at <strong>Shree Maa Krupa Clinic</strong>, Rajkot.
              Evidence-based internal medicine for hypertension, diabetes, rheumatological
              disorders, and complex seasonal fevers — delivered with unhurried attention.
            </motion.p>

            {/* Primary high-contrast CTAs */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1], delay: 0.26 }}
              className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5"
            >
              <a
                href={`tel:${clinicInfo.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-full bg-[#35483b] hover:bg-[#28372e] text-[#f7f6f0] text-[0.9375rem] font-semibold tracking-[0.01em] transition-all duration-200 shadow-[0_14px_26px_-14px_rgba(40,55,46,0.7)] hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call Clinic · {clinicInfo.phone}</span>
              </a>

              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 rounded-full bg-[#fffefa] hover:bg-[#e7ebe3]/70 border border-[#b4beb2] hover:border-[#35483b] text-[#1f2620] text-[0.9375rem] font-semibold transition-all duration-200 hover:-translate-y-0.5"
              >
                <Navigation className="w-4 h-4 text-[#35483b] shrink-0" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </motion.div>

            {/* Location line */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={reduceMotion ? undefined : { opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="mt-6 flex items-start gap-2.5 text-[0.875rem] text-[#555c53]"
            >
              <MapPin className="w-4 h-4 text-[#4f6657] shrink-0 mt-1" aria-hidden="true" />
              <span>
                2nd Floor, Clinic Center, 13 - Manahar Plot Corner, Vidhya Nagar Main Road,
                Opp. Patel Boarding, Rajkot
              </span>
            </motion.div>

            {/* Subtle editorial trust strip */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.4 }}
              className="mt-10 pt-7 border-t border-[#dedfd6] grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6"
            >
              {TRUST_ITEMS.map((item) => (
                <div key={item.value} className="space-y-0.5">
                  <div className="font-serif text-[1.45rem] font-semibold text-[#1f2620] leading-tight">
                    {item.value}
                  </div>
                  <div className="text-[0.75rem] font-medium uppercase tracking-[0.12em] text-[#5c635a]">
                    {item.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right authoritative portrait frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.figure
              initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.14 }}
              className="relative w-full max-w-[440px]"
            >
              {/* Architectural offset frame accent */}
              <div
                className="hidden sm:block absolute -top-3.5 -right-3.5 bottom-6 left-6 rounded-[1.5rem] border border-[#c8d0c4] pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative rounded-[1.5rem] overflow-hidden border border-[#d6dad0] bg-[#e6e8e1] shadow-editorial aspect-[4/5]">
                <img
                  src="/images/dr_samir_portrait.jpg"
                  alt="Dr. Samir Prajapati, MBBS, MD (Medicine), Senior Consultant Physician at Shree Maa Krupa Clinic in Rajkot"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />

                {/* Smooth dark bottom gradient scrim for crisp contrast over the white lab coat */}
                <div
                  className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/75 via-black/25 to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                <div className="absolute bottom-4 inset-x-4 sm:bottom-5 sm:inset-x-5 flex items-end justify-between gap-3 text-white z-10">
                  <div>
                    <p className="font-serif text-[1.4rem] leading-tight font-semibold drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
                      Dr. Samir Prajapati
                    </p>
                    <p className="text-[0.72rem] tracking-[0.12em] uppercase text-white/90 font-medium mt-0.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]">
                      Senior Consultant Physician
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 text-[#28372e] text-[11px] font-semibold shrink-0 shadow-sm">
                    <Award className="w-3 h-3" aria-hidden="true" />
                    Est. 2001
                  </span>
                </div>
              </div>

              <figcaption className="mt-3.5 flex items-center justify-between text-[0.75rem] text-[#5c635a] px-1">
                <span>Shree Maa Krupa Clinic · Rajkot</span>
                <span className="font-mono text-[11px]">API · ISCCM</span>
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
