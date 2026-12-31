import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { clinicInfo } from '@/data/doctorData';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'specialties', label: 'Specialties' },
  { id: 'approach', label: 'Approach' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Visit' },
];

interface SiteHeaderProps {
  activeSection?: string;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({ activeSection = 'home' }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const checkHeaderOverlap = () => {
      setScrolled(window.scrollY > 12);
      const darkEl = document.getElementById('approach');
      if (!darkEl) {
        setOverDark(false);
        return;
      }
      const rect = darkEl.getBoundingClientRect();
      // Header center line (~38px from top)
      setOverDark(rect.top <= 38 && rect.bottom >= 38);
    };

    checkHeaderOverlap();
    window.addEventListener('scroll', checkHeaderOverlap, { passive: true });
    window.addEventListener('resize', checkHeaderOverlap, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkHeaderOverlap);
      window.removeEventListener('resize', checkHeaderOverlap);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full backdrop-blur-md transition-all duration-300',
        overDark
          ? 'bg-[#28372e]/25 border-b border-white/15 shadow-[0_8px_28px_-18px_rgba(0,0,0,0.35)]'
          : scrolled
            ? 'bg-white/25 border-b border-[#1f2620]/10 shadow-[0_8px_28px_-18px_rgba(31,38,32,0.16)]'
            : 'bg-white/20 border-b border-[#1f2620]/[0.06]'
      )}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-[76px] flex items-center justify-between gap-6">
        <a
          href="#home"
          onClick={closeMenu}
          className="group shrink-0 rounded-sm focus-visible:outline-offset-4"
          aria-label="Shree Maa Krupa Clinic — back to top"
        >
          <BrandMark inverted={overDark} />
        </a>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={cn(
                  'relative py-2 text-[0.875rem] font-medium transition-colors duration-200 whitespace-nowrap',
                  overDark
                    ? isActive
                      ? 'text-[#f7f6f0]'
                      : 'text-[#e3ebe2]/85 hover:text-[#f7f6f0]'
                    : isActive
                      ? 'text-[#35483b]'
                      : 'text-[#434a41] hover:text-[#1f2620]'
                )}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    className={cn(
                      'absolute inset-x-0 -bottom-0.5 h-[1.5px]',
                      overDark ? 'bg-[#f7f6f0]' : 'bg-[#35483b]'
                    )}
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop primary action */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href={`tel:${clinicInfo.phoneRaw}`}
            className={cn(
              'inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[0.8125rem] font-semibold tracking-[0.01em] transition-all duration-200 hover:-translate-y-0.5',
              overDark
                ? 'bg-[#f7f6f0]/90 hover:bg-[#f7f6f0] text-[#28372e] shadow-sm'
                : 'bg-[#35483b] hover:bg-[#28372e] text-[#f7f6f0] shadow-[0_8px_18px_-10px_rgba(40,55,46,0.65)]'
            )}
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Call Clinic</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className={cn(
            'lg:hidden w-11 h-11 inline-flex items-center justify-center rounded-full border backdrop-blur-md transition-colors',
            overDark
              ? 'border-white/25 bg-white/10 text-[#f7f6f0] hover:bg-white/20'
              : 'border-[#1f2620]/15 bg-white/40 text-[#1f2620] hover:border-[#4f6657]'
          )}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'lg:hidden overflow-hidden backdrop-blur-xl border-b shadow-[0_20px_36px_-20px_rgba(31,38,32,0.22)]',
              overDark
                ? 'bg-[#28372e]/85 border-white/15'
                : 'bg-[#f7f6f0]/88 border-[#dedfd6]'
            )}
          >
            <nav className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-col" aria-label="Mobile navigation">
              {NAV_LINKS.map((link, index) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={closeMenu}
                  className={cn(
                    'flex items-center justify-between py-3.5 border-b last:border-b-0 transition-colors',
                    overDark
                      ? 'border-white/15 text-[#f7f6f0] hover:text-[#c9d6c8]'
                      : 'border-[#dedfd6]/80 text-[#1f2620] hover:text-[#35483b]'
                  )}
                >
                  <span className="flex items-center gap-4">
                    <span
                      className={cn(
                        'font-mono text-[11px]',
                        overDark ? 'text-[#c9d6c8]' : 'text-[#4f6657]'
                      )}
                    >
                      0{index + 1}
                    </span>
                    <span className="font-serif text-[1.4rem] leading-none">{link.label}</span>
                  </span>
                  <ArrowUpRight
                    className={cn('w-4 h-4', overDark ? 'text-[#c9d6c8]' : 'text-[#5c635a]')}
                    aria-hidden="true"
                  />
                </a>
              ))}
              <p className={cn('pt-4 text-[0.8125rem]', overDark ? 'text-[#d4ddd3]' : 'text-[#5c635a]')}>
                Dr. Samir Prajapati, MD · Vidhya Nagar Main Road, Rajkot
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default SiteHeader;
