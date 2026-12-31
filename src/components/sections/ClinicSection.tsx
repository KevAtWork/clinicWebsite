import React, { useState } from 'react';
import {
  Accessibility,
  ArrowUpRight,
  Check,
  Clock3,
  Copy,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { ClinicStatusBadge } from '@/components/ui/ClinicStatusBadge';
import { clinicInfo } from '@/data/doctorData';

const DIRECTIONS_URL = 'https://maps.google.com/maps?cid=5709935782097990968';
const WHATSAPP_URL = 'https://wa.me/916351539718';
const EMBED_MAP_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.497!2d70.7939566!3d22.2874149!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959cb1c340bc7a1%3A0x4f3dc4575e3e3538!2sDr.%20Samir%20Prajapati-%20Internal%20Medicine%20in%20Rajkot!5e0!3m2!1sen!2sin!4v1696000000000!5m2!1sen!2sin';

export const ClinicSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const fullAddress =
    '2nd Floor, Clinic Center, 13 - Manahar Plot Corner, Vidhya Nagar Main Road, Opp. Patel Boarding, Rajkot, Gujarat 360005';

  const handleCopyAddress = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(fullAddress).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#f0eee6] py-20 sm:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <Reveal>
            <div className="editorial-kicker mb-4">
              <span className="font-mono text-[11px]">07</span>
              <span className="editorial-kicker-rule" />
              <span>Visit &amp; Contact</span>
            </div>
            <h2
              id="contact-heading"
              className="font-serif text-[clamp(2.35rem,4.5vw,3.65rem)] leading-[1.03] font-medium text-[#1f2620]"
            >
              Shree Maa Krupa <em className="text-[#35483b] font-normal">Clinic.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="max-w-sm">
            <p className="text-[0.9375rem] leading-[1.7] text-[#555c53]">
              Conveniently located on Vidhya Nagar Main Road, opposite Patel Boarding in central Rajkot.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Structured contact & timings details */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between">
            <div className="border-t border-[#d4d6cc]">
              {/* Address */}
              <div className="grid grid-cols-[40px_1fr] gap-4 py-5 border-b border-[#d4d6cc]">
                <span className="w-10 h-10 rounded-full border border-[#cdd3c8] bg-[#fffefa] inline-flex items-center justify-center text-[#35483b]">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4f6657]">
                    Clinic Address
                  </p>
                  <p className="mt-1.5 text-[0.9375rem] leading-[1.6] text-[#1f2620] font-medium">
                    {clinicInfo.address.line1}
                  </p>
                  <p className="text-[0.9375rem] leading-[1.6] text-[#454c44]">
                    {clinicInfo.address.line2}
                  </p>
                  <p className="text-[0.9375rem] leading-[1.6] text-[#454c44]">
                    {clinicInfo.address.city}, {clinicInfo.address.state} {clinicInfo.address.postalCode}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="mt-2.5 inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-[#35483b] hover:text-[#1f2620] cursor-pointer transition-colors"
                  >
                    {copied ? (
                      <>
                        <span className="text-emerald-700 font-semibold">Copied</span>
                        <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy full address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Phone */}
              <div className="grid grid-cols-[40px_1fr] gap-4 py-5 border-b border-[#d4d6cc]">
                <span className="w-10 h-10 rounded-full border border-[#cdd3c8] bg-[#fffefa] inline-flex items-center justify-center text-[#35483b]">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4f6657]">
                    Telephone
                  </p>
                  <a
                    href={`tel:${clinicInfo.phoneRaw}`}
                    className="mt-1 inline-block text-[1.05rem] font-semibold text-[#1f2620] hover:text-[#35483b] transition-colors tabular-nums"
                  >
                    {clinicInfo.phone}
                  </a>
                  <p className="text-[0.8125rem] text-[#5c635a] mt-0.5">
                    06351539718 · Call for reception &amp; appointments
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="grid grid-cols-[40px_1fr] gap-4 py-5 border-b border-[#d4d6cc]">
                <span className="w-10 h-10 rounded-full border border-[#cdd3c8] bg-[#fffefa] inline-flex items-center justify-center text-[#35483b]">
                  <Clock3 className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4f6657]">
                      Clinic Timings
                    </p>
                    <ClinicStatusBadge />
                  </div>
                  <div className="text-[0.9rem] space-y-1 pt-0.5">
                    <div className="flex justify-between gap-4">
                      <span className="font-medium text-[#1f2620]">Mon – Fri</span>
                      <span className="text-[#454c44] tabular-nums">10:00 AM – 6:30 PM</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="font-medium text-[#1f2620]">Saturday</span>
                      <span className="text-[#454c44] tabular-nums">10:00 AM – 2:30 PM</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#5c635a]">Sunday</span>
                      <span className="text-[#5c635a]">Closed (Emergency On-Call)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="grid grid-cols-[40px_1fr] gap-4 py-5 border-b border-[#d4d6cc]">
                <span className="w-10 h-10 rounded-full border border-[#cdd3c8] bg-[#fffefa] inline-flex items-center justify-center text-[#35483b]">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4f6657]">
                    WhatsApp
                  </p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-[#1f2620] hover:text-[#35483b] transition-colors"
                  >
                    <span>Message clinic reception</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-[#35483b] hover:bg-[#28372e] text-[#f7f6f0] text-[0.875rem] font-semibold transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
              <a
                href={`tel:${clinicInfo.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-[#fffefa] hover:bg-[#e7ebe3] border border-[#b4beb2] text-[#1f2620] text-[0.875rem] font-semibold transition-colors"
              >
                <Phone className="w-4 h-4 text-[#35483b]" aria-hidden="true" />
                <span>Call Clinic</span>
              </a>
            </div>
          </Reveal>

          {/* Right: Live Embedded Google Map */}
          <Reveal delay={0.1} className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex-1 min-h-[360px] lg:min-h-[450px] rounded-2xl overflow-hidden border border-[#d4d6cc] bg-[#e5e8df] shadow-card-soft">
              <iframe
                src={EMBED_MAP_URL}
                title="Google Map showing Shree Maa Krupa Clinic — Dr. Samir Prajapati, Vidhya Nagar Main Road, Rajkot"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '360px', filter: 'saturate(0.88)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-[#fffefa] border border-[#dedfd6] px-5 py-3.5 text-[0.8125rem] text-[#454c44]">
              <div className="flex items-center gap-2 font-medium text-[#1f2620]">
                <Accessibility className="w-4 h-4 text-[#4f6657] shrink-0" aria-hidden="true" />
                <span>2nd Floor with Elevator Access · AC Waiting Lounge</span>
              </div>
              <span className="text-[#5c635a]">શ્રી મા કૃપા ક્લિનિક · Rajkot</span>
            </div>
          </Reveal>
        </div>

        {/* Emergency disclaimer strip */}
        <p className="mt-10 pt-5 border-t border-[#d4d6cc] text-[0.8125rem] leading-[1.6] text-[#5c635a]">
          <strong className="text-[#3f4740]">Medical Notice:</strong> {clinicInfo.emergencyNotice}
        </p>
      </div>
    </section>
  );
};

export default ClinicSection;
