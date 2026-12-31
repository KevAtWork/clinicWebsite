import React from 'react';
import { cn } from '@/lib/utils';

interface BrandMarkProps {
  inverted?: boolean;
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ inverted = false, className }) => {
  return (
    <span className={cn('inline-flex items-center gap-3 select-none', className)}>
      <span
        className={cn(
          'w-9 h-9 shrink-0 transition-transform duration-300 group-hover:scale-105',
          inverted ? 'text-[#c9d6c8]' : 'text-[#35483b]'
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
          <circle cx="20" cy="20" r="18.25" stroke="currentColor" strokeWidth="1.15" />
          <path d="M20 9v22M9 20h22" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
          <path
            d="M13.8 13.8c3.5.3 5.9 2.7 6.2 6.2-3.5-.3-5.9-2.7-6.2-6.2ZM26.2 26.2c-3.5-.3-5.9-2.7-6.2-6.2 3.5.3 5.9 2.7 6.2 6.2Z"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-serif text-[1.22rem] sm:text-[1.3rem] font-semibold tracking-[-0.02em]',
            inverted ? 'text-[#f7f6f0]' : 'text-[#1f2620]'
          )}
        >
          Shree Maa Krupa
        </span>
        <span
          className={cn(
            'mt-1 font-sans text-[10px] font-medium uppercase tracking-[0.2em]',
            inverted ? 'text-[#b8c6b7]' : 'text-[#5c635a]'
          )}
        >
          Clinic · Rajkot
        </span>
      </span>
    </span>
  );
};

export default BrandMark;
