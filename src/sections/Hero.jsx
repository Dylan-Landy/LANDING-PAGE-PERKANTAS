import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '../components/Button';
import { SectionLabel } from '../components/SectionLabel';
import { TextLineReveal } from '../components/Reveal';
import { heroContent } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Hero.css';

export function Hero() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.14]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);

  return (
    <section id="top" ref={sectionRef} className="hero" aria-label="Pembuka Perkantas Salatiga">
      <motion.div
        className="hero__media"
        style={prefersReduced ? undefined : { y: imageY, scale: imageScale }}
        initial={prefersReduced ? false : { scale: 1.12, opacity: 0.4 }}
        animate={{ scale: 1.03, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={heroContent.image}
          alt={heroContent.imageAlt}
          className="hero__img"
          fetchPriority="high"
        />
      </motion.div>

      <div className="hero__scrim" aria-hidden="true" />

      <motion.div
        className="container hero__content"
        style={prefersReduced ? undefined : { opacity: contentOpacity }}
      >
        <motion.div
          className="hero__eyebrow-row"
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionLabel tone="lime">{heroContent.eyebrow}</SectionLabel>
        </motion.div>

        <h1 className="hero__headline">
          <TextLineReveal immediate delay={0.22} duration={0.9}>
            {heroContent.headlineLine1}
          </TextLineReveal>
          <TextLineReveal immediate delay={0.36} duration={0.95} className="hero__headline-italic">
            {heroContent.headlineItalic}
          </TextLineReveal>
        </h1>

        <div className="hero__bottom">
          <motion.div
            className="hero__sub-group"
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="hero__subheadline">{heroContent.subheadline}</p>
            <div className="hero__cta-wrap">
              <Button href={heroContent.ctaHref} variant="lime">
                {heroContent.ctaPrimary}
              </Button>
            </div>
          </motion.div>

          <motion.a
            href="#tentang"
            className="hero__scroll"
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            aria-label={heroContent.scrollHint}
          >
            <span className="hero__scroll-track" aria-hidden="true">
              <span className="hero__scroll-line scroll-indicator-line" style={{ display: 'block' }} />
            </span>
            <span>{heroContent.scrollHint}</span>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
