import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { clinicInfo } from '../../data/doctorData';
import { getImage } from '../../lib/imageRegistry';
import { 
  MapPin, 
  Clock, 
  Phone, 
  Check, 
  Copy, 
  ExternalLink, 
  Accessibility,
  AlertCircle
} from 'lucide-react';
import { GoogleReviews } from '../ui/GoogleReviews';
import { GoogleReviewButton } from '../ui/GoogleReviewButton';

export const ClinicSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const fullAddress = `${clinicInfo.address.line1}, ${clinicInfo.address.line2}, ${clinicInfo.address.city}, ${clinicInfo.address.state} ${clinicInfo.address.postalCode}`;
  const googleMapsUrl = 'https://maps.google.com/maps?cid=5709935782097990968';

  const copyAddress = () => {
    navigator.clipboard.writeText(fullAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="clinic" className="py-24 sm:py-32 border-t border-border relative bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="04 / CLINIC & PRACTICE"
          title="Shree Maa Krupa Clinic &"
          serifWord="Visiting Details"
          subtitle="Consultation environment, hours, and directions for Dr. Samir Prajapati's practice in Rajkot."
        />

        {/* 2-Column Collage Catalogue Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mt-12 text-left">
          
          {/* Left: Authentic Practice Interior Catalogue Plate */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[16/11] rounded-3xl overflow-hidden border border-border/90 bg-card shadow-xl group"
            >
              {/* Catalogue Tab Header */}
              <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
                <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-xs font-mono tracking-wider uppercase text-white font-semibold">
                  PLATE NO. 02 • CLINIC SUITE
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-primary/90 text-primary-foreground font-mono text-xs uppercase tracking-wider font-semibold">
                  EST. 2001
                </span>
              </div>

              <img
                src={getImage('clinicInterior')}
                alt="Shree Maa Krupa Clinic, Rajkot"
                className="w-full h-full object-cover brightness-[1.04] contrast-[1.04] group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/25 bg-black/75 backdrop-blur-md mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-xs font-mono tracking-wider uppercase text-white font-semibold">
                    RAJKOT, GUJARAT
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-light text-white leading-tight">
                  Shree Maa Krupa Clinic (શ્રી મા કૃપા ક્લિનિક)
                </h3>
                <p className="text-sm font-mono text-neutral-200 mt-1.5">
                  13 Manhar Plot Corner, Vidyanagar Main Road, Rajkot
                </p>
              </div>
            </motion.div>

            {/* Accessibility & Comfort Plaque */}
            <div className="p-4 rounded-2xl border border-border/80 bg-card flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 text-sm font-mono text-foreground shadow-xs">
              <div className="flex items-center gap-2">
                <Accessibility className="w-4 h-4 text-primary shrink-0" />
                <span className="font-medium">2nd Floor with Elevator Access</span>
              </div>
              <div className="text-muted-foreground text-xs sm:text-sm">
                Air-Conditioned Waiting Lounge
              </div>
            </div>
          </div>

          {/* Right: Address & Schedule Catalogue Dossiers */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Address & Navigation Dossier */}
            <div className="rounded-3xl border border-border/90 bg-card overflow-hidden shadow-xs hover:border-primary/40 transition-colors">
              <div className="flex items-center justify-between px-6 py-3.5 bg-muted/40 border-b border-border/70 text-xs sm:text-sm font-mono tracking-wider text-muted-foreground uppercase">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  <span className="font-semibold text-foreground">DOSSIER // CLINIC ADDRESS</span>
                </div>
                <span>LOC. 01</span>
              </div>

              <div className="p-6 sm:p-7 space-y-4">
                <div className="flex items-start gap-3 text-sm sm:text-base text-foreground/85 font-light leading-relaxed">
                  <div className="space-y-1">
                    <p className="text-foreground font-semibold">{clinicInfo.address.line1}</p>
                    <p>{clinicInfo.address.line2}</p>
                    <p>{clinicInfo.address.city}, {clinicInfo.address.state} — {clinicInfo.address.postalCode}</p>
                    <p className="text-sm font-mono text-muted-foreground pt-1">
                      Landmark: Opp. Patel Boarding, Virani Chowk
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border/80">
                  <button
                    type="button"
                    onClick={copyAddress}
                    className="px-4 py-2 rounded-full border border-border bg-muted/60 text-sm font-mono text-foreground hover:bg-primary hover:text-primary-foreground transition-all flex items-center gap-2 cursor-pointer shadow-2xs"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-primary" />
                        <span className="text-primary font-semibold">Copied</span>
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
                    className="px-4 py-2 rounded-full border border-border bg-muted/60 text-sm font-mono text-foreground hover:bg-primary hover:text-primary-foreground transition-all flex items-center gap-1.5 shadow-2xs"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={`tel:${clinicInfo.phoneRaw}`}
                    className="px-4 py-2 rounded-full border border-border bg-muted/60 text-sm font-mono text-foreground hover:bg-primary hover:text-primary-foreground transition-all flex items-center gap-1.5 shadow-2xs"
                  >
                    <Phone className="w-3.5 h-3.5 text-primary" />
                    <span>{clinicInfo.phone}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Consultation Timings Dossier */}
            <div className="rounded-3xl border border-border/90 bg-card overflow-hidden shadow-xs hover:border-primary/40 transition-colors">
              <div className="flex items-center justify-between px-6 py-3.5 bg-muted/40 border-b border-border/70 text-xs sm:text-sm font-mono tracking-wider text-muted-foreground uppercase">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-primary" />
                  <span className="font-semibold text-foreground">DOSSIER // VISITING SCHEDULE</span>
                </div>
                <span className="text-primary font-semibold">WEEKLY SLOTS</span>
              </div>

              <div className="p-6 sm:p-7 space-y-3 font-mono text-sm sm:text-[15px] text-foreground/85">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2.5 border-b border-border/60 gap-1">
                  <span className="text-foreground font-semibold">Monday – Friday:</span>
                  <span className="text-muted-foreground">10:00 AM – 6:30 PM</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2.5 border-b border-border/60 gap-1">
                  <span className="text-foreground font-semibold">Saturday:</span>
                  <span className="text-muted-foreground">10:00 AM – 2:30 PM</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pt-0.5">
                  <span className="text-muted-foreground font-medium">Sunday:</span>
                  <span className="text-muted-foreground">Closed (Emergency On-Call)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Verified Google Reviews Integration */}
        <div id="reviews" className="mt-16 sm:mt-20 pt-12 sm:pt-14 border-t border-border/80 text-left">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs sm:text-sm font-mono tracking-wider uppercase font-semibold mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span>Verified Patient Feedback</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-light text-foreground">
                Patient Experiences &amp; <span className="italic">Google Reviews</span>
              </h3>
            </div>
            <p className="text-sm font-mono text-muted-foreground sm:text-right">
              Direct from Google Maps Verified Consultations • Shree Maa Krupa Clinic
            </p>
          </div>

          <GoogleReviews />

          {/* Exotic Google-Themed 'Write a Review' Button */}
          <GoogleReviewButton />
        </div>

      </div>
    </section>
  );
};
