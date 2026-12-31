import React, { useEffect } from 'react';

interface GoogleReviewsProps {
  className?: string;
}

const ELFSIGHT_SRC = 'https://elfsightcdn.com/platform.js';

/**
 * Preserved Elfsight Google Reviews widget.
 * Uses lazy loading after page load/idle (Vite equivalent of Next.js strategy="lazyOnload")
 * so initial paint remains crisp and fast while keeping live reviews intact.
 */
export const GoogleReviews: React.FC<GoogleReviewsProps> = ({ className = '' }) => {
  useEffect(() => {
    const injectScript = () => {
      if (!document.querySelector(`script[src="${ELFSIGHT_SRC}"]`)) {
        const script = document.createElement('script');
        script.src = ELFSIGHT_SRC;
        script.async = true;
        script.defer = true;
        document.body.appendChild(script);
      }
    };

    const scheduleLazyLoad = () => {
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(injectScript, { timeout: 2500 });
      } else {
        setTimeout(injectScript, 1200);
      }
    };

    if (document.readyState === 'complete') {
      scheduleLazyLoad();
      return;
    }

    window.addEventListener('load', scheduleLazyLoad, { once: true });
    return () => window.removeEventListener('load', scheduleLazyLoad);
  }, []);

  return (
    <div className={`w-full elfsight-shell ${className}`}>
      {/* Elfsight Google Reviews | Preserved Widget ID */}
      <div
        className="elfsight-app-9337222e-00d5-40d6-adad-61f4d4cbf21b"
        data-elfsight-app-lazy
      />
    </div>
  );
};

export default GoogleReviews;
