import React, { useEffect } from 'react';

interface GoogleReviewsProps {
  className?: string;
}

export const GoogleReviews: React.FC<GoogleReviewsProps> = ({ className = '' }) => {
  useEffect(() => {
    // Ensure Elfsight platform script is present
    const scriptSrc = 'https://elfsightcdn.com/platform.js';
    if (!document.querySelector(`script[src="${scriptSrc}"]`)) {
      const script = document.createElement('script');
      script.src = scriptSrc;
      script.async = true;
      document.head.appendChild(script);
    }
  }, []);

  return (
    <div className={`w-full ${className}`}>
      {/* Elfsight Google Reviews | Untitled Google Reviews */}
      <div
        className="elfsight-app-9337222e-00d5-40d6-adad-61f4d4cbf21b"
        data-elfsight-app-lazy
      />
    </div>
  );
};

export default GoogleReviews;
