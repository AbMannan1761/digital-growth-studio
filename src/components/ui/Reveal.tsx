import React, { useEffect, useRef, useState } from 'react';

export type RevealVariant =
  | 'pop'
  | 'fade-up'
  | 'slide-left'
  | 'slide-right'
  | 'wheel-in';

interface RevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  threshold?: number;
}

/**
 * Lightweight IntersectionObserver scroll-reveal component.
 * Animates content smoothly into view as the user scrolls down.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  variant = 'pop',
  delay = 0,
  className = '',
  threshold = 0.14,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Fallback if IntersectionObserver is unavailable
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal-base reveal-${variant} ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
