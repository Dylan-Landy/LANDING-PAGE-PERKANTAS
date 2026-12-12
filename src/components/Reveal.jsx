import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Reusable scroll-triggered reveal wrapper.
 * Supports fade-up, clip-reveal, and staggered timing while respecting prefers-reduced-motion.
 */
export function Reveal({
  children,
  delay = 0,
  duration = 0.75,
  y = 28,
  className = '',
  as = 'div',
  once = true,
}) {
  const prefersReduced = useReducedMotion();
  const Component = motion[as] || motion.div;

  if (prefersReduced) {
    const PlainTag = as;
    return <PlainTag className={className}>{children}</PlainTag>;
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </Component>
  );
}

/**
 * Masks and reveals a single line of editorial typography smoothly from below.
 */
export function TextLineReveal({
  children,
  delay = 0,
  duration = 0.85,
  className = '',
  immediate = false,
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={className}>{children}</span>;
  }

  const animationProps = immediate
    ? {
        initial: { y: '108%', opacity: 0 },
        animate: { y: '0%', opacity: 1 },
      }
    : {
        initial: { y: '108%', opacity: 0 },
        whileInView: { y: '0%', opacity: 1 },
        viewport: { once: true, amount: 0.25 },
      };

  return (
    <span
      className={className}
      style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom' }}
    >
      <motion.span
        style={{ display: 'inline-block' }}
        {...animationProps}
        transition={{
          duration,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}
