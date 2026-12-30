import React from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { GoogleMapsReviews } from '../ui/GoogleMapsReviews';
import { ReviewsCarousel } from '../ui/ReviewsCarousel';
import { GoogleReviewButton } from '../ui/GoogleReviewButton';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-24 sm:py-32 border-t border-border relative bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section Header ──────────────────────────────────────────── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 text-left">
          <SectionHeading
            number="05 / PATIENT REVIEWS"
            title="Reflections on Care &"
            serifWord="Diagnostic Trust"
            subtitle="Authentic experiences from patients and families treated by Dr. Samir Prajapati in Rajkot."
            className="mb-0"
          />
          <div className="py-2.5 px-4 rounded-full border border-border bg-card flex items-center gap-2.5 shadow-2xs self-start md:self-auto shrink-0 text-sm font-mono text-foreground/80 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Verified Google Reviews</span>
          </div>
        </div>

        {/* ── Live Google Maps Embed ──────────────────────────────────── */}
        {/* This updates automatically whenever a new review is posted on Google */}
        <GoogleMapsReviews height={480} className="mb-16" />

        {/* ── Featured Reviews divider ────────────────────────────────── */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-px bg-border" />
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-card text-xs font-mono uppercase tracking-widest text-muted-foreground font-semibold shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            Featured Reviews
          </div>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* ── Curated local carousel (editable in doctorData.ts) ──────── */}
        <ReviewsCarousel autoPlayInterval={5500} className="max-w-3xl mx-auto mb-12" />

        {/* ── Write a review CTA ─────────────────────────────────────── */}
        <GoogleReviewButton />
      </div>
    </section>
  );
};

