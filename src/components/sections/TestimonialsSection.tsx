import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { GoogleReviews } from '@/components/ui/GoogleReviews';
import { GoogleReviewButton } from '@/components/ui/GoogleReviewButton';

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-[#eeeee7] py-20 sm:py-28 border-b border-[#dedfd6]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <Reveal>
            <div className="editorial-kicker mb-4">
              <span className="font-mono text-[11px]">05</span>
              <span className="editorial-kicker-rule" />
              <span>Patient Reviews</span>
            </div>
            <h2
              id="reviews-heading"
              className="font-serif text-[clamp(2.35rem,4.5vw,3.65rem)] leading-[1.03] font-medium text-[#1f2620]"
            >
              In their own <em className="text-[#35483b] font-normal">words.</em>
            </h2>
            <p className="mt-3.5 max-w-xl text-[0.96rem] leading-[1.7] text-[#555c53]">
              Authentic feedback shared by patients and families on Google Maps after visiting Dr. Samir Prajapati at Shree Maa Krupa Clinic.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="shrink-0">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fffefa] border border-[#dedfd6] text-[0.8125rem] font-medium text-[#35483b] shadow-xs">
              <ShieldCheck className="w-4 h-4 text-[#4f6657]" aria-hidden="true" />
              <span>Verified Google Reviews</span>
            </div>
          </Reveal>
        </div>

        {/* Seamless container blending the Elfsight Google Reviews widget */}
        <Reveal delay={0.06}>
          <div className="rounded-2xl bg-[#f7f6f0] border border-[#dedfd6] p-4 sm:p-7 shadow-card-soft min-h-[140px]">
            <GoogleReviews />
          </div>
        </Reveal>

        {/* Direct Google Maps Leave a Review CTA */}
        <GoogleReviewButton className="mt-2" />
      </div>
    </section>
  );
};

export default TestimonialsSection;
