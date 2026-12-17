import React, { useEffect, useRef, useState } from 'react';

interface RevealSectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  initiallyVisible?: boolean;
}

/**
 * Scroll-triggered reveal wrapper using IntersectionObserver.
 */
export const RevealSection: React.FC<RevealSectionProps> = ({
  id,
  children,
  className = '',
  initiallyVisible = false,
}) => {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(initiallyVisible);

  useEffect(() => {
    if (initiallyVisible) return;
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [initiallyVisible]);

  return (
    <section id={id} ref={ref} className={`reveal ${visible ? 'visible' : ''} ${className}`}>
      {children}
    </section>
  );
};
