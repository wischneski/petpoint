'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  width?: 'fit-content' | '100%';
  delay?: number;
}

export function Reveal({ children, width = '100%', delay = 0 }: RevealProps) {
  const [animate, setAnimate] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)
        || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let initialObservation = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        // Leave content already in view in place during hydration.
        if (!initialObservation) setAnimate(true);
        observer.disconnect();
      }
      initialObservation = false;
    }, { rootMargin: '0px 0px -48px 0px' });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative z-1" style={{ width }}>
      <div className={animate ? 'reveal-enter' : undefined} style={{ animationDelay: `${delay}ms` }}>
        {children}
      </div>
    </div>
  );
}
