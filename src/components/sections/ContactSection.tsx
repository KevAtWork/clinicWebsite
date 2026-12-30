import React, { useState } from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { clinicInfo } from '../../data/doctorData';
import { HoverRevealCards } from '../ui/cards';
import { getImage } from '../../lib/imageRegistry';
import {
  ExternalLink,
  Copy,
  Check,
  AlertCircle,
  Train,
  Send,
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');

  const fullAddressString = `${clinicInfo.address.line1}, ${clinicInfo.address.line2}, ${clinicInfo.address.city}, ${clinicInfo.address.state} ${clinicInfo.address.postalCode}`;

  const copyAddress = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    navigator.clipboard.writeText(fullAddressString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail) return;
    setInquirySent(true);
  };

  const googleMapsUrl = 'https://maps.google.com/maps?cid=5709935782097990968';

  return (
    <section id="contact" className="py-24 sm:py-32 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="08 / CONTACT"
          title="Clinic Location &"
          serifWord="Visiting Information"
          subtitle="Shree Maa Krupa Clinic, Vidyanagar Main Road, Rajkot."
        />

        {/* Clinic Entrance — full-width visual card */}
        <div className="mb-5">
          <HoverRevealCards
            layout="horizontal"
            cards={[
              {
                id: 'contact-entrance',
                title: 'Visit the Clinic',
                subtitle: 'VIDYANAGAR MAIN ROAD',
                imageUrl: getImage('contactClinicEntrance'),
              },
            ]}
            cardClassName="h-[280px] sm:h-[340px]"
            showArrow={false}
          />
        </div>

        {/* Address Actions */}
        <div className="flex flex-wrap items-center gap-3 mb-10">
          <button
            type="button"
            onClick={copyAddress}
            className="px-4 py-2 rounded-full border border-white/20 bg-white/[0.04] backdrop-blur-md text-sm font-mono text-white hover:bg-white hover:text-black transition-all flex items-center gap-2"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-semibold">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Address</span>
              </>
            )}
          </button>
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full border border-white/20 bg-white/[0.04] backdrop-blur-md text-sm font-mono text-neutral-200 hover:text-white hover:bg-white/10 transition-all flex items-center gap-1.5"
          >
            <span>Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Map + Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Map */}
          <div className="lg:col-span-6 rounded-3xl border border-white/10 bg-neutral-950/70 p-6 sm:p-7 shadow-xl backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-neutral-300 font-semibold">CLINIC LOCATION</div>
                <div className="text-base font-serif font-light text-white">Vidyanagar Main Road • Virani Chowk</div>
              </div>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-sm font-mono text-neutral-200 hover:text-white transition-colors"
              >
                <span>Navigate</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="relative aspect-[16/9] rounded-2xl border border-white/10 bg-[#09090b] overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 subtle-grid opacity-30" />
              <div className="absolute top-0 bottom-0 left-1/3 w-[2px] bg-white/20" />
              <div className="absolute left-0 right-0 top-1/2 h-[2px] bg-white/20" />
              <span className="absolute top-3 left-1/3 -translate-x-1/2 text-xs font-mono text-neutral-300 tracking-wider -rotate-90 font-medium">
                VIDYANAGAR MAIN ROAD
              </span>
              <span className="absolute left-4 top-1/2 -translate-y-4 text-xs font-mono text-neutral-300 tracking-wider font-medium">
                13 MANHAR PLOT / VIRANI CHOWK
              </span>
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-white/10 border border-white flex items-center justify-center animate-pulse">
                  <div className="w-4 h-4 rounded-full bg-white flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-black" />
                  </div>
                </div>
                <div className="mt-2 px-3.5 py-1.5 rounded-md border border-white/20 bg-black/90 text-xs sm:text-sm font-mono text-white text-center shadow-lg">
                  Shree Maa Krupa Clinic • 2nd Floor
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-white/5 flex items-start gap-3 text-sm text-neutral-300 font-mono">
              <Train className="w-4 h-4 text-white shrink-0 mt-0.5" />
              <span>
                13 Manhar Plot Corner, Vidyanagar Main Road (opp. Patel Boarding, Virani Chowk). Elevator access.
              </span>
            </div>


          </div>

          {/* Inquiry Form — UIverse subscribe card style */}
          <div className="lg:col-span-6 flex items-center justify-center py-8">
            <div className="subscribe-card">
              <div className="subscribe-card__inner">
                <span className="subscribe-card__label">GENERAL INQUIRY</span>
                <h3 className="subscribe-card__title">
                  Write to<br />
                  <em>the Clinic</em>
                </h3>

                {inquirySent ? (
                  <div className="subscribe-card__success">
                    <div className="subscribe-card__success-icon">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <p className="subscribe-card__success-text">
                      Inquiry received — we'll respond within one business day.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="subscribe-card__form">
                    <div className="subscribe-card__field">
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        placeholder="Your name"
                        className="subscribe-card__input"
                      />
                    </div>
                    <div className="subscribe-card__field">
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        placeholder="Email address"
                        className="subscribe-card__input"
                      />
                    </div>
                    <button
                      type="submit"
                      className="subscribe-card__submit"
                      aria-label="Send inquiry"
                    >
                      <Send className="w-3.5 h-3.5 mr-1.5" />
                      SEND
                    </button>
                  </form>
                )}
              </div>
              {/* decorative tail */}
              <div className="subscribe-card__tail" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
