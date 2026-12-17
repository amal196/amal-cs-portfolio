import React, { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  target?: number;
  suffix?: string;
  text?: string;
}

/**
 * Smooth ease-out counter that animates once when scrolled into view.
 */
export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ target, suffix = '', text }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<string>(text ?? `${target ?? 0}${suffix}`);

  useEffect(() => {
    if (text !== undefined || target === undefined) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(`${target}${suffix}`);
      return;
    }

    const el = ref.current;
    if (!el) return;

    let started = false;
    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || started) return;
        started = true;
        obs.disconnect();

        const duration = 850;
        const start = performance.now();

        const step = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(eased * target);
          setDisplay(`${current}${suffix}`);
          if (progress < 1) requestAnimationFrame(step);
        };

        requestAnimationFrame(step);
      },
      { threshold: 0.25 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [target, suffix, text]);

  return <span ref={ref}>{display}</span>;
};
