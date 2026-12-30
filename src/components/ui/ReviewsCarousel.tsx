import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { patientReviews } from '../../data/doctorData';
import { cn } from '@/lib/utils';

// ─── Types ────────────────────────────────────────────────────────────────────

interface ReviewsCarouselProps {
  /** How many ms between auto-advances. Default 5000. */
  autoPlayInterval?: number;
  className?: string;
}

// ─── Star Rating ──────────────────────────────────────────────────────────────

const StarRating: React.FC<{ rating: number; className?: string }> = ({
  rating,
  className,
}) => (
  <div
    className={cn('flex items-center gap-0.5', className)}
    aria-label={`${rating} out of 5 stars`}
    role="img"
  >
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={cn(
          'w-4 h-4 transition-colors',
          i < rating
            ? 'fill-[#FBBC05] text-[#FBBC05]'
            : 'fill-muted text-muted-foreground/30'
        )}
        aria-hidden="true"
      />
    ))}
  </div>
);

// ─── Avatar ───────────────────────────────────────────────────────────────────

const ReviewerAvatar: React.FC<{ initials: string; index: number }> = ({
  initials,
  index,
}) => {
  const palettes = [
    { bg: 'bg-emerald-100', text: 'text-emerald-800', border: 'border-emerald-200' },
    { bg: 'bg-sky-100',     text: 'text-sky-800',     border: 'border-sky-200'     },
    { bg: 'bg-violet-100',  text: 'text-violet-800',  border: 'border-violet-200'  },
    { bg: 'bg-amber-100',   text: 'text-amber-800',   border: 'border-amber-200'   },
    { bg: 'bg-rose-100',    text: 'text-rose-800',    border: 'border-rose-200'    },
  ];
  const p = palettes[index % palettes.length];
  return (
    <div
      className={cn(
        'w-12 h-12 rounded-full flex items-center justify-center text-sm font-mono font-bold border-2 shrink-0 select-none',
        p.bg, p.text, p.border
      )}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
};

// ─── Google Logo SVG ──────────────────────────────────────────────────────────

const GoogleLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
  </svg>
);

// ─── Main Carousel ────────────────────────────────────────────────────────────

export const ReviewsCarousel: React.FC<ReviewsCarouselProps> = ({
  autoPlayInterval = 5000,
  className,
}) => {
  const reviews = patientReviews;
  const total = reviews.length;

  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [isPaused, setIsPaused] = useState(false);

  // Touch / drag state
  const dragStartX = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // ── Navigation helpers ────────────────────────────────────────────────────

  const goTo = useCallback(
    (index: number, dir: 'next' | 'prev' = 'next') => {
      if (isAnimating) return;
      setDirection(dir);
      setIsAnimating(true);
      setCurrent((index + total) % total);
      setTimeout(() => setIsAnimating(false), 480);
    },
    [isAnimating, total]
  );

  const next = useCallback(() => goTo(current + 1, 'next'), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1, 'prev'), [current, goTo]);

  // ── Auto-play ─────────────────────────────────────────────────────────────

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, autoPlayInterval);
    return () => clearInterval(timer);
  }, [isPaused, next, autoPlayInterval]);

  // ── Keyboard ──────────────────────────────────────────────────────────────

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev]);

  // ── Touch / drag ──────────────────────────────────────────────────────────

  const onPointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const diff = e.clientX - dragStartX.current;
    if (Math.abs(diff) > 48) {
      diff < 0 ? next() : prev();
    }
    dragStartX.current = null;
  };

  const review = reviews[current];

  return (
    <div
      className={cn('w-full relative', className)}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* ── Main Card ─────────────────────────────────────────────────────── */}
      <div
        ref={containerRef}
        role="region"
        aria-label="Patient reviews carousel"
        aria-roledescription="carousel"
        className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm select-none cursor-grab active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        {/* Large decorative quote mark */}
        <div
          className="absolute top-4 right-8 text-[8rem] leading-none font-serif text-primary/8 pointer-events-none select-none"
          aria-hidden="true"
        >
          &#8220;
        </div>

        <div
          key={current}
          className="p-8 sm:p-10 md:p-12"
          aria-live="polite"
          aria-atomic="true"
          style={{
            animation: isAnimating
              ? `${direction === 'next' ? 'slideInFromRight' : 'slideInFromLeft'} 0.42s cubic-bezier(0.25,0.46,0.45,0.94) both`
              : undefined,
          }}
        >
          {/* ── Top row: Google badge + stars + date ── */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-3 border-b border-border/60">
            <div className="flex flex-wrap items-center gap-2">
              {/* Google G logo */}
              <div className="w-7 h-7 rounded-full bg-white shadow-xs border border-neutral-200 flex items-center justify-center shrink-0 p-1">
                <GoogleLogo className="w-full h-full" />
              </div>
              <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground font-semibold">
                Google Review
              </span>
              {review.verified && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 whitespace-nowrap">
                  ✓ Verified
                </span>
              )}
            </div>

            <div className="flex items-center sm:flex-col sm:items-end justify-between sm:justify-start gap-1 shrink-0 w-full sm:w-auto">
              <StarRating rating={review.rating} />
              <span className="text-xs font-mono text-muted-foreground whitespace-nowrap">{review.date}</span>
            </div>
          </div>

          {/* ── Condition badge ── */}
          {review.conditionContext && (
            <div className="mb-5">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono uppercase tracking-widest font-semibold bg-primary/10 text-primary border border-primary/20">
                {review.conditionContext}
              </span>
            </div>
          )}

          {/* ── Quote text ── */}
          <blockquote className="relative mb-8">
            <Quote
              className="absolute -top-1 -left-1 w-5 h-5 text-primary/30 fill-primary/10"
              aria-hidden="true"
            />
            <p className="text-sm sm:text-base lg:text-lg font-sans text-foreground/90 leading-relaxed pl-6 italic">
              {review.quote}
            </p>
          </blockquote>

          {/* ── Author row ── */}
          <div className="flex items-center gap-3 pt-4 border-t border-border">
            <ReviewerAvatar initials={review.initials} index={current} />
            <div>
              <p className="text-sm font-sans font-semibold text-foreground">
                {review.author}
              </p>
              <p className="text-xs font-mono text-muted-foreground mt-0.5">
                Patient • Shree Maa Krupa Clinic, Rajkot
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Controls row: prev · dots · next ──────────────────────────────── */}
      <div className="flex items-center justify-between mt-5 px-1">
        {/* Prev */}
        <button
          onClick={prev}
          aria-label="Previous review"
          className="group flex items-center justify-center w-9 h-9 rounded-full border border-border bg-card text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
        </button>

        {/* Dot indicators */}
        <div className="flex items-center gap-2" role="tablist" aria-label="Review slides">
          {reviews.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === current}
              aria-label={`Go to review ${i + 1}`}
              onClick={() => goTo(i, i > current ? 'next' : 'prev')}
              className={cn(
                'rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                i === current
                  ? 'w-6 h-2 bg-primary'
                  : 'w-2 h-2 bg-border hover:bg-muted-foreground'
              )}
            />
          ))}
        </div>

        {/* Next */}
        <button
          onClick={next}
          aria-label="Next review"
          className="group flex items-center justify-center w-9 h-9 rounded-full border border-border bg-card text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* ── Progress bar ──────────────────────────────────────────────────── */}
      <div className="mt-3 h-0.5 w-full rounded-full bg-border overflow-hidden" aria-hidden="true">
        <div
          key={`progress-${current}-${isPaused}`}
          className="h-full bg-primary rounded-full"
          style={
            !isPaused
              ? {
                  animation: `reviewProgress ${autoPlayInterval}ms linear forwards`,
                }
              : { width: '0%' }
          }
        />
      </div>

      {/* ── Review counter ───────────────────────────────────────────────── */}
      <p className="mt-2 text-center text-xs font-mono text-muted-foreground" aria-live="polite">
        {current + 1} / {total}
      </p>
    </div>
  );
};

export default ReviewsCarousel;
