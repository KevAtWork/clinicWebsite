import React from 'react';
import { Navigation, Phone } from 'lucide-react';

const DIRECTIONS_URL = 'https://maps.google.com/maps?cid=5709935782097990968';

export const MobileActionBar: React.FC = () => {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#f7f6f0]/92 backdrop-blur-xl border-t border-[#dedfd6] shadow-[0_-10px_28px_-18px_rgba(31,38,32,0.25)] px-4 pt-2.5 pb-[calc(0.65rem+env(safe-area-inset-bottom))]"
      role="region"
      aria-label="Quick clinic actions"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href="tel:+916351539718"
          className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-full bg-[#35483b] text-[#f7f6f0] text-[0.875rem] font-semibold tracking-[0.01em] active:scale-[0.98] transition-transform shadow-sm"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Call Clinic</span>
        </a>
        <a
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-full bg-[#fffefa] border border-[#b9c2b6] text-[#1f2620] text-[0.875rem] font-semibold tracking-[0.01em] active:scale-[0.98] transition-transform"
        >
          <Navigation className="w-4 h-4 text-[#35483b] shrink-0" aria-hidden="true" />
          <span>Directions</span>
        </a>
      </div>
    </div>
  );
};

export default MobileActionBar;
