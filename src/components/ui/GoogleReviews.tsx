import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import reviewsData from '@/data/reviews.json';
import { cn } from '@/lib/utils';

export interface SyncedReview {
  id: string;
  author: string;
  rating: number;
  relativeTime: string;
  text: string;
}

export interface ReviewsPayload {
  rating: number;
  totalReviews: number;
  lastUpdated: string;
  reviews: SyncedReview[];
}

const MAX_COLLAPSED_CHARS = 220;

function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'P';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export const EditorialStars: React.FC<{ rating: number; size?: number; className?: string }> = ({
  rating,
  size = 13,
  className,
}) => {
  const filledCount = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <div
      className={cn('inline-flex items-center gap-0.5', className)}
      aria-label={`${filledCount} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={star <= filledCount ? '#B88A3B' : 'none'}
          stroke="#B88A3B"
          strokeWidth="1.6"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 2.5l2.92 6.08 6.68.93-4.86 4.68 1.18 6.63L12 17.65l-5.92 3.17 1.18-6.63-4.86-4.68 6.68-.93L12 2.5z" />
        </svg>
      ))}
    </div>
  );
};

const GoogleGMark: React.FC = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="shrink-0 opacity-85"
  >
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      fill="#EA4335"
    />
  </svg>
);

const ReviewCard: React.FC<{ review: SyncedReview }> = ({ review }) => {
  const [expanded, setExpanded] = useState(false);
  const text = review.text.trim();
  const isLong = text.length > MAX_COLLAPSED_CHARS;
  const visibleText = !isLong || expanded ? text : `${text.slice(0, MAX_COLLAPSED_CHARS).trimEnd()}…`;

  return (
    <article className="bg-[#FAF9F6] border border-[#1F2D24]/10 hover:border-[#1F2D24]/25 transition-colors duration-200 rounded-xl p-7 md:p-8 flex flex-col justify-between min-h-[250px] text-left">
      <div>
        {/* Top Metadata Row */}
        <div className="flex items-center justify-between gap-3 mb-5">
          <EditorialStars rating={review.rating} size={13} />
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#1F2D24]/45 whitespace-nowrap">
            {review.relativeTime || 'Google Review'}
          </span>
        </div>

        {/* Review Body */}
        <p className="text-[15px] leading-[1.7] text-[#1F2D24]/85 font-normal">
          {visibleText}
        </p>

        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="mt-2.5 text-[13px] font-medium text-[#28372E] underline underline-offset-4 decoration-[#1F2D24]/25 hover:decoration-[#28372E] transition-colors cursor-pointer"
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
      </div>

      {/* Bottom Attribution Footer */}
      <footer className="border-t border-[#1F2D24]/8 pt-4 mt-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="w-[34px] h-[34px] rounded-full bg-[#E9ECE6] text-[#1F2D24] text-xs font-medium tracking-wider inline-flex items-center justify-center shrink-0 select-none"
            aria-hidden="true"
          >
            {getInitials(review.author)}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#1F2D24] truncate leading-snug">
              {review.author}
            </p>
            <p className="text-[11px] text-[#1F2D24]/50 leading-snug">
              Verified on Google Maps
            </p>
          </div>
        </div>
        <GoogleGMark />
      </footer>
    </article>
  );
};

function getPerPageCount(): number {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 768) return 2;
  return 1;
}

interface GoogleReviewsProps {
  className?: string;
}

export const GoogleReviews: React.FC<GoogleReviewsProps> = ({ className = '' }) => {
  const payload = reviewsData as ReviewsPayload;
  const reviews = Array.isArray(payload.reviews)
    ? payload.reviews.filter((r) => typeof r?.text === 'string' && r.text.trim().length > 0)
    : [];

  const [perPage, setPerPage] = useState<number>(() => getPerPageCount());
  const [page, setPage] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const transitionTimer = useRef<number | null>(null);

  useEffect(() => {
    const onResize = () => {
      const next = getPerPageCount();
      setPerPage((prev) => {
        if (prev !== next) {
          setPage(0);
        }
        return next;
      });
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      if (transitionTimer.current !== null) {
        window.clearTimeout(transitionTimer.current);
      }
    };
  }, []);

  if (reviews.length === 0) {
    return (
      <div
        className={cn(
          'bg-[#FAF9F6] border border-[#1F2D24]/10 rounded-xl p-8 md:p-10 text-center',
          className
        )}
      >
        <EditorialStars rating={payload.rating || 4.9} size={14} className="justify-center mb-3" />
        <p className="font-serif text-[1.45rem] leading-snug text-[#1F2D24]">
          Verified patient stories are synced directly from Google Maps.
        </p>
        <p className="mt-2 text-sm text-[#1F2D24]/60 max-w-md mx-auto leading-relaxed">
          Rated {Number(payload.rating || 4.9).toFixed(1)} across {payload.totalReviews || 53}+ verified
          visits at Shree Maa Krupa Clinic. Use the link below to read every review or share your own.
        </p>
      </div>
    );
  }

  const totalPages = Math.max(1, Math.ceil(reviews.length / perPage));
  const safePage = Math.min(page, totalPages - 1);
  const visibleReviews = reviews.slice(safePage * perPage, safePage * perPage + perPage);

  const goToPage = (nextPage: number) => {
    const target = (nextPage + totalPages) % totalPages;
    if (target === safePage) return;
    setIsTransitioning(true);
    if (transitionTimer.current !== null) {
      window.clearTimeout(transitionTimer.current);
    }
    transitionTimer.current = window.setTimeout(() => {
      setPage(target);
      setIsTransitioning(false);
    }, 160);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || totalPages <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta > 0) {
        goToPage(safePage + 1);
      } else {
        goToPage(safePage - 1);
      }
    }
  };

  const formatIndex = (num: number) => String(num).padStart(2, '0');

  return (
    <div className={cn('w-full', className)}>
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={cn(
          'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 transition-all duration-[250ms] ease-out',
          isTransitioning ? 'opacity-0 translate-y-1.5' : 'opacity-100 translate-y-0'
        )}
      >
        {visibleReviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>

      {/* Controls Bar */}
      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-between gap-4">
          <p className="font-mono text-xs tracking-[0.14em] text-[#1F2D24]/60 tabular-nums">
            {formatIndex(safePage + 1)} / {formatIndex(totalPages)}
          </p>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => goToPage(safePage - 1)}
              aria-label="Previous reviews"
              className="w-10 h-10 rounded-full border border-[#1F2D24]/15 bg-[#FAF9F6] text-[#1F2D24] hover:border-[#1F2D24]/40 hover:bg-[#F1F0EA] transition-colors duration-200 inline-flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goToPage(safePage + 1)}
              aria-label="Next reviews"
              className="w-10 h-10 rounded-full border border-[#1F2D24]/15 bg-[#FAF9F6] text-[#1F2D24] hover:border-[#1F2D24]/40 hover:bg-[#F1F0EA] transition-colors duration-200 inline-flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GoogleReviews;
