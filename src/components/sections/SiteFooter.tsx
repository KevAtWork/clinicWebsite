import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { BrandMark } from '@/components/ui/BrandMark';
import { clinicInfo } from '@/data/doctorData';

const FOOTER_LINKS = [
  { label: 'About Doctor', href: '#about' },
  { label: 'Specialties', href: '#specialties' },
  { label: 'Approach', href: '#approach' },
  { label: 'Patient Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Visit & Contact', href: '#contact' },
];

export const SiteFooter: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#28372e] text-[#f2f2eb] pt-14 pb-24 md:pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" className="group inline-block" aria-label="Shree Maa Krupa Clinic — home">
              <BrandMark inverted />
            </a>
            <p className="font-serif text-[1.45rem] leading-[1.2] text-[#dce4da] max-w-xs">
              Thoughtful internal medicine, grounded in listening.
            </p>
          </div>

          <nav className="lg:col-span-3" aria-label="Footer navigation">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#b4c4b3] mb-4">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[0.875rem]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#d4ddd3] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3 space-y-2.5 text-[0.875rem]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#b4c4b3] mb-4">
              Clinic Address
            </p>
            <p className="text-[#d4ddd3] leading-[1.6]">
              2nd Floor, Clinic Center, 13 - Manahar Plot Corner, Vidhya Nagar Main Road, Opp. Patel Boarding, Rajkot, Gujarat 360005
            </p>
            <a
              href={`tel:${clinicInfo.phoneRaw}`}
              className="inline-flex items-center gap-1.5 text-white font-semibold hover:text-[#c9d6c8] transition-colors pt-1"
            >
              <span>{clinicInfo.phone}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-2 flex sm:justify-end items-start">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#f2f2eb]/25 text-[0.8125rem] font-medium text-[#e6ede5] hover:bg-[#f2f2eb]/10 transition-colors cursor-pointer"
              aria-label="Scroll back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-[#f2f2eb]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-[0.8rem] text-[#bdc8bc] text-center sm:text-left">
          <span>
            © {new Date().getFullYear()} Shree Maa Krupa Clinic · Dr. Samir Prajapati, MBBS, MD
          </span>
          <span className="font-mono text-[11px] tracking-[0.06em]">
            GMC Reg. G-10961 · maakrupaclinic.com
          </span>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
