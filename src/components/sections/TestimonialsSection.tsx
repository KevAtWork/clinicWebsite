import React from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { EditorialStars, GoogleReviews, type ReviewsPayload } from '@/components/ui/GoogleReviews';
import { GoogleReviewButton } from '@/components/ui/GoogleReviewButton';
import reviewsData from '@/data/reviews.json';

export const TestimonialsSection: React.FC = () => {
  const payload = reviewsData as ReviewsPayload;
  const ratingDisplay = Number.isFinite(payload.rating) ? payload.rating.toFixed(1) : '4.9';
  const totalCount = Number.isFinite(payload.totalReviews) ? payload.totalReviews : 53;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-[#F7F5F0] py-20 sm:py-28 border-b border-[#1F2D24]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Editorial Rating Ledger (Header Bar) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 mb-10 border-b border-[#1F2D24]/10">
          <Reveal>
            <div className="editorial-kicker mb-4">
              <span className="font-mono text-[11px]">05</span>
              <span className="editorial-kicker-rule" />
              <span>Patient Reviews</span>
            </div>
            <h2
              id="reviews-heading"
              className="font-serif text-[clamp(2.35rem,4.5vw,3.65rem)] leading-[1.03] font-medium text-[#1F2D24]"
            >
              In their own <em className="text-[#28372E] font-normal">words.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="shrink-0 md:text-right">
            <div className="inline-flex md:flex items-center md:justify-end gap-4">
              <span className="font-serif text-[3.1rem] sm:text-[3.5rem] leading-none font-medium text-[#1F2D24] tabular-nums">
                {ratingDisplay}
              </span>
              <div className="flex flex-col items-start gap-1.5">
                <EditorialStars rating={Number(ratingDisplay)} size={14} />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1F2D24]/60">
                  {totalCount}+ Verified Google Reviews
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bespoke Editorial Reviews Grid / Carousel */}
        <Reveal delay={0.06}>
          <GoogleReviews />
        </Reveal>

        {/* Preserved Google Maps CTA */}
        <GoogleReviewButton className="mt-4" />
      </div>
    </section>
  );
};

export default TestimonialsSection;
