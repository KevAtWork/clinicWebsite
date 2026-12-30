import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import {
  IconBrandWhatsapp,
  IconPhoneCall,
  IconMapPin,
  IconMail,
} from '@tabler/icons-react';
import { clinicInfo, doctorProfile } from '../../data/doctorData';

interface DockItem {
  title: string;
  icon: React.ReactNode;
  href: string;
  bgColor: string;
}

const DOCK_ITEMS: DockItem[] = [
  {
    title: 'WhatsApp Direct',
    icon: <IconBrandWhatsapp stroke={1.5} />,
    href: 'https://wa.me/916351539718',
    bgColor: '#075e54',
  },
  {
    title: 'Telephone Reception',
    icon: <IconPhoneCall stroke={1.5} />,
    href: `tel:${clinicInfo.phoneRaw}`,
    bgColor: '#0ea5e9',
  },
  {
    title: 'Clinic Directions',
    icon: <IconMapPin stroke={1.5} />,
    href: 'https://maps.google.com/maps?cid=5709935782097990968',
    bgColor: '#c2410c',
  },
  {
    title: 'Electronic Mail',
    icon: <IconMail stroke={1.5} />,
    href: `mailto:${clinicInfo.email}`,
    bgColor: '#ff6347',
  },
];

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="w-full bg-card text-card-foreground border-t border-border/80 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 relative select-none">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* Minimal Identity Bar & Quick Return */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
          <div className="space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-primary" />
              <h3 className="text-lg sm:text-xl font-serif font-medium text-foreground tracking-wide">
                {doctorProfile.name}
              </h3>
              <span className="text-sm font-mono text-muted-foreground font-medium">• MD (Medicine)</span>
            </div>
            <p className="text-sm font-mono text-muted-foreground">
              Consultant Physician • Shree Maa Krupa Clinic, Rajkot
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top of page"
            className="group inline-flex items-center gap-2 text-sm font-mono uppercase tracking-wider font-semibold text-muted-foreground hover:text-foreground transition-colors focus:outline-none cursor-pointer border border-border px-5 py-2.5 rounded-full bg-muted/40 hover:bg-muted shadow-2xs"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4 text-muted-foreground group-hover:text-foreground group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Minimal Communications Dock */}
        <div className="flex flex-col items-center justify-center gap-4 pt-4 border-t border-border/60">
          <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.18em] text-muted-foreground font-semibold">
            Direct Clinical Inquiries &amp; Consultations
          </span>

          <div
            className="w-fit max-w-full rounded-full px-3.5 sm:px-5 py-2 bg-card/95 backdrop-blur-md border border-border/80 shadow-xs flex items-center gap-3 sm:gap-6 relative overflow-visible"
          >
            {DOCK_ITEMS.map((item, index) => (
              <a
                key={index}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="Btn group"
                aria-label={item.title}
                style={{ '--btn-bg': item.bgColor } as React.CSSProperties}
                title={item.title}
              >
                <span className="svgContainer text-white [&>svg]:w-5 [&>svg]:h-5">
                  {item.icon}
                </span>
                <span className="BG" />
              </a>
            ))}
          </div>
        </div>

        {/* Discreet Closing Legal & Location Line */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm font-mono text-muted-foreground pt-4 border-t border-border/60 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2.5 gap-y-1">
            <span>13 Manhar Plot Corner, Vidyanagar Main Road, Rajkot</span>
            <span className="text-border hidden sm:inline">•</span>
            <span>GMC Reg. G-10961</span>
          </div>

          <div>
            &copy; {new Date().getFullYear()} Shree Maa Krupa Clinic. All rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
};
