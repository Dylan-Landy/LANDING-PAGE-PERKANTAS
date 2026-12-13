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
        { scale: 1.12 },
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
      <div className="container">
        <Reveal>
          <div className="about__top-bar">
            <SectionLabel tone="light">{aboutContent.label}</SectionLabel>
            <span className="about__index-tag">
              {aboutContent.index} — {aboutContent.tag}
            </span>
          </div>
        </Reveal>

        <div className="about__grid">
          <div className="about__story">
            <h2 className="about__heading">
              <TextLineReveal>{aboutContent.headingStart}</TextLineReveal>{' '}
              <TextLineReveal delay={0.12} className="about__heading-italic">
                {aboutContent.headingItalic}
              </TextLineReveal>
            </h2>

            <div className="about__narrative">
              <Reveal delay={0.12}>
                <p className="about__lead">{aboutContent.lead}</p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="about__body">{aboutContent.body}</p>
              </Reveal>
            </div>

            <Reveal delay={0.26}>
              <div className="about__pillars">
                {aboutContent.pillars.map((pillar) => (
                  <article key={pillar.title} className="about__pillar">
                    <span className="about__pillar-num">{pillar.number}</span>
                    <h3 className="about__pillar-title">{pillar.title}</h3>
                    <p className="about__pillar-caption">{pillar.caption}</p>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.16} className="about__media-col">
            <figure className="about__figure">
              <div className="about__photo-frame">
                <img
                  ref={photoRef}
                  src={aboutContent.image}
                  alt={aboutContent.imageAlt}
                  className="about__photo"
                  loading="lazy"
                />
              </div>
              <figcaption className="about__figcaption">
                <span className="about__figcaption-tag">{aboutContent.imageTag}</span>
                <p className="about__photo-caption">{aboutContent.imageCaption}</p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
