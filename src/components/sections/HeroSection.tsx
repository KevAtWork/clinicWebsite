import React, { useState, useEffect, useRef } from 'react';
import { motion, animate, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { doctorProfile } from '../../data/doctorData';
import { getImage } from '../../lib/imageRegistry';

/**
 * Smooth, elegant counter with longer duration and fluid luxury easing
 */
interface SmoothCounterProps {
  end: number;
  suffix?: string;
  duration?: number;
}

const SmoothCounter: React.FC<SmoothCounterProps> = ({ end, suffix = '', duration = 1.8 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { margin: '-20px', once: true });

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(0, end, {
      duration,
      ease: [0.16, 1, 0.3, 1], // Smooth luxury deceleration curve
      onUpdate: (latest) => {
        setCount(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [isInView, end, duration]);

  return (
    <span ref={ref} className="tabular-nums font-light">
      {count}{suffix}
    </span>
  );
};

export const HeroSection: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative w-full min-h-[100svh] min-h-[100dvh] flex flex-col justify-center items-center overflow-hidden bg-[#f8f7f4] select-none"
    >
      {/* SAGE GARDEN GLOW BACKGROUND - Exact palette (#7c9082, #bfc9bb, #ced4bf) */}
      <div
        className="absolute top-[48%] left-1/2 w-[420px] sm:w-[750px] lg:w-[1100px] h-[400px] sm:h-[600px] lg:h-[750px] rounded-full blur-[90px] sm:blur-[110px] pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(124, 144, 130, 0.48) 0%, rgba(191, 201, 187, 0.35) 45%, rgba(206, 212, 191, 0.2) 68%, rgba(248, 247, 244, 0) 85%)',
          transform: 'translate3d(-50%, -50%, 0)',
          WebkitTransform: 'translate3d(-50%, -50%, 0)',
          willChange: 'transform',
        }}
      />

      {/* 
        CENTER FOREGROUND: Doctor Transparent Portrait
        Desktop: Full prominence in center channel (100% opacity)
        Mobile/Tablet: Gracefully scaled with soft blend so text remains 100% legible
      */}
      <div className="absolute bottom-4 sm:bottom-10 lg:bottom-24 left-1/2 -translate-x-1/2 h-[48vh] sm:h-[60vh] lg:h-[80vh] max-h-[650px] flex items-end justify-center pointer-events-none z-10 opacity-30 sm:opacity-45 lg:opacity-100 transition-opacity duration-500">
        <motion.img
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          src={getImage('heroPortrait')}
          alt={doctorProfile.name}
          className="object-contain h-full w-auto max-w-[85vw] lg:max-w-none select-none"
          style={{
            filter: 'drop-shadow(0 20px 36px rgba(42, 59, 50, 0.22))',
            objectPosition: 'bottom center'
          }}
        />
      </div>

      {/* 
        HERO CONTENT CONTAINER: Perfectly Balanced 3-Column Layout
        Left: "Meet Dr Samir" + Glassmorphic "Get in Touch"
        Center: 5-column channel for portrait on desktop
        Right: 3 uniform text stat items on desktop
      */}
      <div className="relative z-20 w-full max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-14 min-h-[100svh] min-h-[100dvh] flex flex-col justify-center pt-28 pb-12 sm:pt-32 sm:pb-16 lg:py-0 pointer-events-none">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center w-full my-auto">

          {/* LEFT: "Meet Dr Samir" */}
          <div className="lg:col-span-4 flex flex-col items-start justify-center text-left pointer-events-auto">
            {/* Clinical eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full border border-[#7c9082]/30 bg-[#7c9082]/10 mb-3 sm:mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7c9082]" />
              <span className="text-[11px] sm:text-xs font-mono tracking-[0.16em] uppercase text-[#2e4033] font-semibold">
                Rajkot • Est. 2001
              </span>
            </div>

            {/* Three Lines of Equal Font Size with Previous Bold Sans Font and Moderate Kerning */}
            <h1
              className="font-sans font-bold text-[clamp(2.75rem,7.5vw,5.5rem)] sm:text-6xl lg:text-7xl xl:text-8xl leading-[1.02] tracking-[0.02em] select-none"
              style={{ color: 'rgba(124, 144, 130, 0.85)' }}
            >
              <span className="block">Meet</span>
              <span className="block">Dr</span>
              <span className="block">Samir</span>
            </h1>

            {/* Premium Frosted Glassmorphic Get in Touch Button */}
            <div className="pt-5 sm:pt-7">
              <a
                href="#clinic"
                className="group inline-flex items-center gap-3 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full transition-all duration-300 cursor-pointer hover:-translate-y-0.5 active:translate-y-0 bg-white/95 hover:bg-white backdrop-blur-md border border-[#7c9082]/35 shadow-xs hover:shadow-md hover:border-primary"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full bg-primary group-hover:scale-125 transition-all duration-300 shadow-xs"
                  style={{
                    boxShadow: '0 0 8px rgba(124, 144, 130, 0.6)'
                  }}
                />
                <span className="font-sans font-semibold text-xs sm:text-sm tracking-wider uppercase text-[#26352b] transition-colors group-hover:text-primary">
                  Get in Touch
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#26352b] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
              </a>
            </div>

            {/* MOBILE & TABLET COMPACT STATS BAR (< lg) */}
            <div className="w-full mt-7 sm:mt-8 lg:hidden pointer-events-auto">
              <div className="grid grid-cols-3 gap-2 p-3 sm:p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-[#7c9082]/30 shadow-xs text-center">
                <div className="space-y-0.5">
                  <div className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#617968] font-semibold truncate">
                    Credentials
                  </div>
                  <div className="text-xs sm:text-sm md:text-base font-sans font-semibold text-[#1f2a22]">
                    MBBS, MD
                  </div>
                  <div className="text-[10px] sm:text-xs font-sans text-[#475b4d] font-medium hidden sm:block">
                    Medicine
                  </div>
                </div>

                <div className="border-x border-[#bfc9bb]/60 px-1 space-y-0.5">
                  <div className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#617968] font-semibold truncate">
                    Patients
                  </div>
                  <div className="text-sm sm:text-base md:text-xl font-sans font-semibold text-[#1f2a22]">
                    <SmoothCounter end={10} suffix="k+" duration={1.8} />
                  </div>
                  <div className="text-[10px] sm:text-xs font-sans text-[#475b4d] font-medium hidden sm:block">
                    Satisfied
                  </div>
                </div>

                <div className="space-y-0.5">
                  <div className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#617968] font-semibold truncate">
                    Experience
                  </div>
                  <div className="text-sm sm:text-base md:text-xl font-sans font-semibold text-[#1f2a22]">
                    <SmoothCounter end={25} suffix="+" duration={1.8} />
                  </div>
                  <div className="text-[10px] sm:text-xs font-sans text-[#475b4d] font-medium hidden sm:block">
                    Years
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CENTER SPACER: Spans 5 columns to guarantee generous medium distance between doctor and right texts */}
          <div className="hidden lg:block lg:col-span-5 h-[60vh] pointer-events-none" />

          {/* RIGHT: Stats — dedicated 3-column stack on desktop (>= lg) */}
          <div className="hidden lg:flex lg:col-span-3 flex-col justify-center items-start lg:pl-4 space-y-7 sm:space-y-8 lg:space-y-9 text-left pointer-events-auto">

            {/* 1. Degree & Medical Specialty */}
            <div className="space-y-1">
              <div className="text-xs sm:text-sm font-mono tracking-[0.16em] uppercase text-[#617968] font-semibold">
                Credentials
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-sans font-medium text-[#26352b] tracking-tight leading-snug">
                MBBS, MD (Medicine)
              </h2>
              <p className="text-sm font-sans tracking-wide uppercase text-[#475b4d] font-semibold">
                Consultant Physician
              </p>
            </div>

            {/* Uniform Hairline Divider */}
            <div className="w-12 h-px bg-[#bfc9bb]/70" />

            {/* 2. Patient Counter */}
            <div className="space-y-1">
              <div className="text-xs sm:text-sm font-mono tracking-[0.16em] uppercase text-[#617968] font-semibold">
                Patient Care
              </div>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-sans font-light text-[#1f2a22] tracking-tight">
                <SmoothCounter end={10} suffix="k+" duration={1.8} />
              </div>
              <p className="text-sm font-sans tracking-wide uppercase text-[#475b4d] font-semibold">
                Satisfied Patients
              </p>
            </div>

            {/* Uniform Hairline Divider */}
            <div className="w-12 h-px bg-[#bfc9bb]/70" />

            {/* 3. Experience Counter */}
            <div className="space-y-1">
              <div className="text-xs sm:text-sm font-mono tracking-[0.16em] uppercase text-[#617968] font-semibold">
                Clinical Authority
              </div>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-sans font-light text-[#1f2a22] tracking-tight">
                <SmoothCounter end={25} suffix="+" duration={1.8} />
              </div>
              <p className="text-sm font-sans tracking-wide uppercase text-[#475b4d] font-semibold">
                Years of Experience
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
