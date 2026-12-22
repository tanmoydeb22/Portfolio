import { useEffect, useRef, useState } from 'react';
import { m, useInView, useReducedMotion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1];

/**
 * Reliable editorial word/line clip-path reveal.
 * Observes the static outer wrapper (never shifted children) so headings
 * reveal 100% deterministically on smooth scroll, programmatic jumps, and mobile.
 */
export default function SplitText({
  id,
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  by = 'words',
  trigger = 'inView', // 'inView' | 'mount'
}) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: true, amount: 0.05 });
  const [revealed, setRevealed] = useState(
    trigger === 'mount' || Boolean(prefersReducedMotion)
  );

  useEffect(() => {
    if (trigger === 'mount' || inView || prefersReducedMotion) {
      setRevealed(true);
    }
  }, [trigger, inView, prefersReducedMotion]);

  // Safety check for elements already scrolled above or intersecting on fast jump scrolls
  useEffect(() => {
    if (revealed || !containerRef.current) return;
    const checkPosition = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        setRevealed(true);
      }
    };
    checkPosition();
    window.addEventListener('scroll', checkPosition, { passive: true });
    return () => window.removeEventListener('scroll', checkPosition);
  }, [revealed]);

  if (prefersReducedMotion) {
    return (
      <Tag id={id} ref={containerRef} className={className}>
        {text}
      </Tag>
    );
  }

  const tokens = by === 'lines' ? text.split('\n') : text.split(' ');

  return (
    <Tag id={id} ref={containerRef} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {tokens.map((token, i) => (
          <span
            key={`${i}-${token}`}
            className="inline-block overflow-y-clip overflow-x-visible px-[0.06em] -mx-[0.06em] pb-[0.1em] align-bottom"
          >
            <m.span
              className="inline-block will-change-transform"
              initial={{ y: '104%', opacity: 0 }}
              animate={revealed ? { y: '0%', opacity: 1 } : { y: '104%', opacity: 0 }}
              transition={{
                duration: 0.68,
                delay: delay + Math.min(i * 0.028, 0.36),
                ease: EASE,
              }}
            >
              {token}
              {by === 'words' && i < tokens.length - 1 ? '\u00A0' : ''}
            </m.span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
