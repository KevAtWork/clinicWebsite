import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

/**
 * GoogleMapsReviews
 *
 * Embeds the clinic's Google Maps listing directly in the page.
 * Reviews shown here are LIVE — they update automatically whenever a
 * new review is written on Google, with no manual work required.
 *
 * The embed URL uses the free Google Maps Embed API (no API key needed).
 * It is constructed from the Place CID extracted from the business profile URL.
 *
 * CID: 5713218088879972664  (decimal form of 0x4f3dc4575e3e3538)
 */

// ─── Config ───────────────────────────────────────────────────────────────────

// The Maps embed URL pointing to the clinic with reviews tab pre-selected.
// We use the /maps/embed route which is free, no API key required.
const EMBED_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.497!2d70.7939566!3d22.2874149!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959cb1c340bc7a1%3A0x4f3dc4575e3e3538!2sDr.%20Samir%20Prajapati-%20Internal%20Medicine%20in%20Rajkot!5e0!3m2!1sen!2sin!4v1696000000000!5m2!1sen!2sin';

// ─── Component ────────────────────────────────────────────────────────────────

interface GoogleMapsReviewsProps {
  className?: string;
  /** Height of the embed in px. Default: 500 */
  height?: number;
}

export const GoogleMapsReviews: React.FC<GoogleMapsReviewsProps> = ({
  className,
  height = 500,
}) => {
  const [loaded, setLoaded] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Fade-in once iframe reports load
  const handleLoad = () => setLoaded(true);

  return (
    <div className={cn('w-full', className)}>
      {/* ── Frame wrapper ──────────────────────────────────────────────── */}
      <div
        className="relative w-full rounded-2xl overflow-hidden border border-border shadow-sm bg-muted/30"
        style={{ height }}
      >
        {/* Skeleton shimmer while loading */}
        {!loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-muted/40 animate-pulse">
            <svg
              className="w-10 h-10 text-muted-foreground/40"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
            <span className="text-xs font-mono text-muted-foreground">Loading Google Reviews…</span>
          </div>
        )}

        <iframe
          ref={iframeRef}
          src={EMBED_SRC}
          title="Google Maps listing for Dr. Samir Prajapati — Internal Medicine, Rajkot"
          width="100%"
          height="100%"
          style={{
            border: 0,
            opacity: loaded ? 1 : 0,
            transition: 'opacity 0.5s ease',
          }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={handleLoad}
          aria-label="Google Maps listing showing live patient reviews for Dr. Samir Prajapati"
        />
      </div>

      {/* ── Live sync notice ───────────────────────────────────────────── */}
      <p className="mt-3 text-center text-xs font-mono text-muted-foreground flex items-center justify-center gap-1.5">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
        Live · Updates automatically when new Google reviews are posted
      </p>
    </div>
  );
};

export default GoogleMapsReviews;
