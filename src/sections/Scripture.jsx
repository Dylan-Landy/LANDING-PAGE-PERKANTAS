import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Reveal } from '../components/Reveal';
import { SectionLabel } from '../components/SectionLabel';
import { scriptureContent } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Scripture.css';

gsap.registerPlugin(ScrollTrigger);

export function Scripture() {
  const sectionRef = useRef(null);
  const mediaRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !sectionRef.current || !mediaRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mediaRef.current,
        { yPercent: -8, scale: 1.08 },
        {
          yPercent: 8,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section ref={sectionRef} className="scripture" aria-label="Panggilan dan Firman">
      <div ref={mediaRef} className="scripture__media">
        <img
          src={scriptureContent.image}
          alt={scriptureContent.imageAlt}
          className="scripture__img"
          loading="lazy"
        />
      </div>
      <div className="scripture__scrim" aria-hidden="true" />

      <div className="container scripture__inner">
        <Reveal>
          <SectionLabel tone="lime">{scriptureContent.label}</SectionLabel>
        </Reveal>

        <Reveal delay={0.12}>
          <blockquote className="scripture__quote">
            “{scriptureContent.quoteStart}{' '}
            <span className="scripture__quote-italic">{scriptureContent.quoteItalic}</span>{' '}
            {scriptureContent.quoteEnd}”
          </blockquote>
        </Reveal>

        <Reveal delay={0.22}>
          <cite className="scripture__ref" style={{ fontStyle: 'normal' }}>
            {scriptureContent.reference}
          </cite>
        </Reveal>
      </div>
    </section>
  );
}
