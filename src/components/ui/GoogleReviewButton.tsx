import React from 'react';
import { Star, ExternalLink, ShieldCheck } from 'lucide-react';

interface GoogleReviewButtonProps {
  className?: string;
}

export const GOOGLE_PROFILE_URL =
  'https://www.google.com/maps/place/Dr.+Samir+Prajapati-+Internal+Medicine+in+Rajkot/@22.2874149,70.7939566,17z/data=!3m1!5s0x3959ca16d37be51d:0xb32a434bd2b9e408!4m18!1m9!3m8!1s0x3959cb1c340bc7a1:0x4f3dc4575e3e3538!2sDr.+Samir+Prajapati-+Internal+Medicine+in+Rajkot!8m2!3d22.2874149!4d70.7939566!9m1!1b1!16s%2Fg%2F11sr74sqrc!3m7!1s0x3959cb1c340bc7a1:0x4f3dc4575e3e3538!8m2!3d22.2874149!4d70.7939566!9m1!1b1!16s%2Fg%2F11sr74sqrc?entry=ttu&g_ep=EgoyMDI2MDkxNi4wIKXMDSoASAFQAw%3D%3D';

export const GoogleReviewButton: React.FC<GoogleReviewButtonProps> = ({ className = '' }) => {
  return (
    <div className={`flex flex-col items-center justify-center pt-8 pb-4 text-center ${className}`}>
      {/* Exotic Premium Google Action Button */}
      <a
        href={GOOGLE_PROFILE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Write a review for Dr. Samir Prajapati on Google"
        className="group inline-flex items-center gap-3 sm:gap-4 px-4 sm:px-8 py-3 sm:py-4 rounded-full bg-card hover:bg-card/80 backdrop-blur-xl border border-border hover:border-primary/50 text-foreground shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer max-w-full"
      >

        {/* Authentic Multi-Color Google "G" Icon */}
        <div className="w-8 h-8 rounded-full bg-white shadow-xs p-1.5 flex items-center justify-center shrink-0 border border-neutral-100 group-hover:scale-110 transition-transform duration-300">
          <svg viewBox="0 0 24 24" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              fill="#EA4335"
            />
          </svg>
        </div>

        {/* Text Details & Star Ratings */}
        <div className="flex flex-col text-left min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs sm:text-base font-sans font-semibold tracking-wide text-foreground group-hover:text-primary transition-colors">
              Write a Review on Google
            </span>
            {/* Google Blue Verified Checkmark Badge */}
            <span
              className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-mono tracking-wider font-semibold text-[#1a73e8] bg-[#e8f0fe] border border-[#d2e3fc]"
              title="Official Google Business Profile"
            >
              <ShieldCheck className="w-3 h-3 text-[#1a73e8]" />
              <span>Verified</span>
            </span>
          </div>

          <div className="flex items-center gap-2 mt-0.5 flex-wrap">
            {/* 5 Golden Google Rating Stars */}
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-[#FBBC05] text-[#FBBC05]"
                />
              ))}
            </div>
            <span className="text-[11px] sm:text-sm font-mono text-muted-foreground group-hover:text-foreground transition-colors font-medium">
              5.0 Star Practice • Rajkot
            </span>
          </div>
        </div>

        {/* Action Indicator Arrow */}
        <div className="ml-1 sm:ml-2 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-muted/70 group-hover:bg-primary group-hover:text-primary-foreground flex items-center justify-center transition-all duration-300 text-muted-foreground shrink-0">
          <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </a>

      {/* Subtle Reassurance Microcopy */}
      <p className="mt-3 text-xs sm:text-sm font-mono text-muted-foreground max-w-md">
        Verified Google Maps Listing • Help families in Rajkot find experienced internal medicine care
      </p>
    </div>
  );
};

export default GoogleReviewButton;
