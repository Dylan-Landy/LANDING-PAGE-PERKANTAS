import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Reveal, TextLineReveal } from '../components/Reveal';
import { SectionLabel } from '../components/SectionLabel';
import { aboutContent } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef(null);
  const photoRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !photoRef.current || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        photoRef.current,
        { scale: 1.14 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section id="tentang" ref={sectionRef} className="about">
      <div className="container about__grid">
        <div className="about__story">
          <Reveal>
            <SectionLabel tone="light">{aboutContent.label}</SectionLabel>
          </Reveal>

          <h2 className="about__heading">
            <TextLineReveal>{aboutContent.headingStart}</TextLineReveal>{' '}
            <TextLineReveal delay={0.12} className="about__heading-italic">
              {aboutContent.headingItalic}
            </TextLineReveal>
          </h2>

          <div className="about__narrative">
            {aboutContent.paragraphs.map((text, idx) => (
              <Reveal key={idx} delay={0.12 + idx * 0.08}>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.25}>
            <div className="about__pillars">
              {aboutContent.pillars.map((pillar) => (
                <div key={pillar.title} className="about__pillar">
                  <h3 className="about__pillar-title">{pillar.title}</h3>
                  <p className="about__pillar-caption">{pillar.caption}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="about__media-col">
          <div className="about__photo-frame">
            <img
              ref={photoRef}
              src={aboutContent.image}
              alt={aboutContent.imageAlt}
              className="about__photo"
              loading="lazy"
            />
          </div>
          <p className="about__photo-caption">{aboutContent.imageCaption}</p>
        </Reveal>
      </div>
    </section>
  );
}
