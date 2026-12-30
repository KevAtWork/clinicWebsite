import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronDown, X, Menu } from 'lucide-react';
import { RandomLetterSwap } from './random-letter-swap';

interface DropdownChild {
  label: string;
  sublabel: string;
  href: string;
  id: string;
}

interface NavItem {
  label: string;
  href: string;
  id: string;
  dropdownKey?: 'about' | 'services' | 'reviews';
  children?: DropdownChild[];
  footerNote?: string;
}

interface NavbarProps {
  activeSection?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection = 'hero' }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'about' | 'services' | 'reviews' | null>(null);
  const [hoveredNavId, setHoveredNavId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedSection, setMobileExpandedSection] = useState<string | null>(null);

  const navContainerRef = useRef<HTMLDivElement>(null);
  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Optimized scroll listener using requestAnimationFrame with state guard
  useEffect(() => {
    let rafId: number | null = null;
    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 24;
          setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
          rafId = null;
        });
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Close dropdown on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent background scroll when mobile menu is active
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navItems: NavItem[] = [
    {
      label: 'Profile',
      href: '#profile',
      id: 'profile',
    },
    {
      label: 'Expertise',
      href: '#expertise',
      id: 'expertise',
    },
    {
      label: 'Experience',
      href: '#experience',
      id: 'experience',
    },
    {
      label: 'Philosophy',
      href: '#philosophy',
      id: 'philosophy',
    },
    {
      label: 'Clinic & Visit',
      href: '#clinic',
      id: 'clinic',
    },
  ];

  const handleDropdownEnter = (key: 'about' | 'services' | 'reviews') => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(key);
  };

  const handleDropdownLeave = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 280);
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) => {
    if (item.dropdownKey) {
      e.preventDefault();
      // Toggle dropdown on click
      setActiveDropdown((prev) => (prev === item.dropdownKey ? null : item.dropdownKey!));
    } else {
      scrollToSection(e, item.href);
    }
  };

  const scrollToSection = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const isItemActive = (item: NavItem) => {
    if (item.id === activeSection) return true;
    if (item.children) {
      return item.children.some((child) => child.id === activeSection);
    }
    return false;
  };

  const currentDropdownData = navItems.find((item) => item.dropdownKey === activeDropdown);

  return (
    <>
      {/* 
        BACKGROUND FOCUS / DIMMING OVERLAY
        When a dropdown is active, the entire website gently recedes.
        Clicking anywhere on this layer smoothly closes the liquid navigation.
      */}
      <AnimatePresence>
        {(activeDropdown !== null || mobileMenuOpen) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => {
              setActiveDropdown(null);
              setMobileMenuOpen(false);
            }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[3px] pointer-events-auto cursor-pointer"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* 
        FLOATING NAVIGATION HEADER CONTAINER
        Detached from viewport edges with generous breathing room.
        Zero borders anywhere.
      */}
      <header 
        className="fixed top-4 sm:top-6 left-0 right-0 z-50 flex justify-center pointer-events-none px-3 sm:px-6"
        style={{
          transform: 'translateZ(0)',
          WebkitTransform: 'translateZ(0)',
        }}
      >
        {/* DESKTOP LIQUID MORPH NAVIGATION CONTAINER */}
        <div
          ref={navContainerRef}
          className="hidden lg:flex justify-center pointer-events-auto max-w-5xl w-full"
        >
          <motion.nav
            onMouseEnter={() => {
              if (dropdownTimeoutRef.current) {
                clearTimeout(dropdownTimeoutRef.current);
              }
            }}
            onMouseLeave={handleDropdownLeave}
            className={`overflow-hidden border border-border transition-all duration-300 ease-out ${
              activeDropdown !== null
                ? 'w-full max-w-4xl rounded-3xl p-6 bg-card/98 backdrop-blur-xl shadow-xl'
                : `w-fit rounded-full px-5 py-2 ${
                    isScrolled
                      ? 'bg-card/95 backdrop-blur-xl shadow-md border-border/90'
                      : 'bg-card/90 backdrop-blur-lg shadow-xs border-border/70'
                  }`
            }`}
            style={{
              WebkitBackdropFilter: 'blur(16px)',
              backdropFilter: 'blur(16px)',
              transform: 'translateZ(0)',
              WebkitTransform: 'translateZ(0)',
              willChange: 'transform',
            }}
          >
            {/* TOP BAR ROW: Brand Identifier + Navigation Links */}
            <div className="flex items-center justify-between gap-6 sm:gap-8">
              {/* BRAND IDENTIFIER */}
              <a
                href="#hero"
                onClick={(e) => scrollToSection(e, '#hero')}
                className="flex items-center gap-2.5 group focus:outline-none flex-shrink-0 whitespace-nowrap"
                aria-label="Dr. Samir Prajapati - Return to top"
              >
                <div className="w-8 h-8 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center font-serif text-xs font-bold tracking-wider text-primary group-hover:bg-primary group-hover:text-white transition-all flex-shrink-0">
                  SP
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-sm font-serif font-semibold tracking-wider uppercase text-foreground group-hover:text-primary transition-colors whitespace-nowrap">
                    Dr. Samir Prajapati
                  </span>
                </div>
              </a>

              {/* PRIMARY NAVIGATION LINKS */}
              <div className="flex items-center gap-1.5 flex-shrink-0">
                {navItems.map((item) => {
                  const active = isItemActive(item);
                  const isDropdownActive = activeDropdown === item.dropdownKey;
                  const hasDropdown = Boolean(item.dropdownKey);

                  return (
                    <div
                      key={item.id}
                      className="relative"
                      onMouseEnter={() => {
                        setHoveredNavId(item.id);
                        if (hasDropdown && item.dropdownKey) {
                          handleDropdownEnter(item.dropdownKey);
                        } else {
                          setActiveDropdown(null);
                        }
                      }}
                      onMouseLeave={() => setHoveredNavId(null)}
                    >
                      <a
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item)}
                        className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs sm:text-[13px] font-mono tracking-wider uppercase rounded-full transition-all duration-300 cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-primary/15 text-primary font-bold shadow-xs'
                            : isDropdownActive || hoveredNavId === item.id
                            ? 'bg-muted/70 text-foreground font-semibold'
                            : 'text-foreground/70 hover:text-foreground font-semibold hover:bg-muted/50'
                        }`}
                      >
                        <RandomLetterSwap
                          label={item.label}
                          staggerDuration={0.025}
                          transition={{ duration: 0.55, type: 'spring', stiffness: 200, damping: 22 }}
                          className="relative z-10 whitespace-nowrap"
                        />

                        {hasDropdown && (
                          <ChevronDown
                            className={`relative z-10 w-3 h-3 transition-transform duration-300 ${
                              isDropdownActive ? 'rotate-180 text-foreground' : 'text-muted-foreground'
                            }`}
                          />
                        )}
                      </a>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                {/* Theme toggle removed */}
              </div>
            </div>

            {/* 
              LIQUID MORPH EXPANDED DROPDOWN PANEL
              The same floating container physically stretches and expands
              to reveal minimal, high-end editorial clinical navigation.
            */}
            <AnimatePresence mode="popLayout">
              {activeDropdown !== null && currentDropdownData && (
                <motion.div
                  key={activeDropdown}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="pt-6 mt-4"
                >
                  {/* Grid Layout of Dropdown Children */}
                  <div
                    className={`grid gap-3 ${
                      currentDropdownData.children && currentDropdownData.children.length > 3
                        ? 'grid-cols-2'
                        : 'grid-cols-3'
                    }`}
                  >
                    {currentDropdownData.children?.map((child) => {
                      const isChildActive = activeSection === child.id;
                      return (
                        <a
                          key={child.id}
                          href={child.href}
                          onClick={(e) => scrollToSection(e, child.href)}
                          className={`group flex flex-col justify-between p-4 rounded-2xl transition-all duration-200 text-left border ${
                            isChildActive
                              ? 'bg-primary/10 border-primary/30 text-primary'
                              : 'bg-card/60 hover:bg-muted/80 border-border/60 text-foreground'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="text-sm font-mono font-semibold tracking-wider uppercase text-foreground group-hover:text-primary transition-colors">
                              {child.label}
                            </div>
                            <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all group-hover:text-primary" />
                          </div>
                          <div className="mt-2 text-xs leading-relaxed text-muted-foreground group-hover:text-foreground transition-colors font-sans">
                            {child.sublabel}
                          </div>
                        </a>
                      );
                    })}
                  </div>

                  {/* Dropdown Editorial Footer Note */}
                  {currentDropdownData.footerNote && (
                    <div className="mt-5 pt-3 flex items-center justify-between text-xs sm:text-sm font-mono text-muted-foreground tracking-wider border-t border-border">
                      <span>{currentDropdownData.footerNote}</span>
                      <a
                        href="#clinic"
                        onClick={(e) => scrollToSection(e, '#clinic')}
                        className="text-primary hover:text-foreground font-medium transition-colors flex items-center gap-1"
                      >
                        <span>Visit Clinic</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.nav>
        </div>

        {/* MOBILE NAVIGATION TRIGGER & CONTAINER */}
        <div className="block lg:hidden pointer-events-auto w-full max-w-sm sm:max-w-md md:max-w-lg">
          <motion.nav
            transition={{
              type: 'spring',
              stiffness: 340,
              damping: 30,
              mass: 0.8,
            }}
            className={`mx-auto overflow-hidden transition-colors duration-300 border border-border ${
              mobileMenuOpen
                ? 'w-full rounded-3xl p-6 bg-card/98 backdrop-blur-xl shadow-xl max-h-[85vh] overflow-y-auto'
                : `w-full rounded-full px-3.5 sm:px-4 py-2 shadow-sm flex items-center justify-between ${
                    isScrolled
                      ? 'bg-card/95 backdrop-blur-xl shadow-md border-border/90'
                      : 'bg-card/90 backdrop-blur-lg shadow-xs border-border/70'
                  }`
            }`}
            style={{
              WebkitBackdropFilter: 'blur(16px)',
              backdropFilter: 'blur(16px)',
              transform: 'translateZ(0)',
              WebkitTransform: 'translateZ(0)',
            }}
          >
            {/* Mobile Header Bar */}
            <div className="flex items-center justify-between w-full gap-2">
              <a
                href="#hero"
                onClick={(e) => scrollToSection(e, '#hero')}
                className="flex items-center gap-2 group focus:outline-none min-w-0"
              >
                <div className="w-8 h-8 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center font-serif text-xs font-bold text-primary shrink-0">
                  SP
                </div>
                <span className="text-xs sm:text-sm font-serif font-semibold tracking-wider uppercase text-foreground truncate">
                  Dr. Samir Prajapati
                </span>
              </a>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-1.5 text-foreground hover:text-primary rounded-full border border-border bg-card transition-colors focus:outline-none cursor-pointer shrink-0"
                  aria-label="Toggle navigation menu"
                >
                  {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Mobile Expanded Sheet Content */}
            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="pt-6 space-y-4 text-left"
                >
                  <div className="text-xs font-mono tracking-wider uppercase text-muted-foreground font-semibold pb-1">
                    Clinical Practice Navigation
                  </div>

                  <div className="space-y-1">
                    {navItems.map((item) => {
                      const hasChildren = Boolean(item.children && item.children.length > 0);
                      const isExpanded = mobileExpandedSection === item.id;
                      const active = isItemActive(item);

                      return (
                        <div key={item.id} className="py-1">
                          <div className="flex items-center justify-between">
                            <a
                              href={item.href}
                              onClick={(e) => scrollToSection(e, item.href)}
                              className={`text-lg font-serif transition-colors py-1 ${
                                active ? 'text-primary font-medium' : 'text-foreground/80 hover:text-foreground font-normal'
                              }`}
                            >
                              {item.label}
                            </a>

                            {hasChildren && (
                              <button
                                type="button"
                                onClick={() =>
                                  setMobileExpandedSection(isExpanded ? null : item.id)
                                }
                                className="p-2 text-muted-foreground hover:text-foreground focus:outline-none"
                                aria-label={`Toggle ${item.label} submenu`}
                              >
                                <ChevronDown
                                  className={`w-4 h-4 transition-transform duration-200 ${
                                    isExpanded ? 'rotate-180 text-foreground' : ''
                                  }`}
                                />
                              </button>
                            )}
                          </div>

                          {/* Mobile Accordion Children */}
                          <AnimatePresence initial={false}>
                            {hasChildren && isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden pl-3 pt-1 space-y-2 ml-1"
                              >
                                {item.children?.map((child) => (
                                  <a
                                    key={child.id}
                                    href={child.href}
                                    onClick={(e) => scrollToSection(e, child.href)}
                                    className="block py-1.5 text-sm font-mono text-muted-foreground hover:text-foreground transition-colors"
                                  >
                                    <div className="text-foreground font-medium">{child.label}</div>
                                    <div className="text-xs text-muted-foreground font-sans mt-0.5">
                                      {child.sublabel}
                                    </div>
                                  </a>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>

                  {/* Practice Info in Mobile Drawer */}
                  <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs sm:text-sm font-mono text-muted-foreground">
                    <span>Shree Maa Krupa Clinic</span>
                    <span>Rajkot, Gujarat</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.nav>
        </div>
      </header>
    </>
  );
};
