import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { Button } from '../components/Button';
import { Reveal, TextLineReveal } from '../components/Reveal';
import { SectionLabel } from '../components/SectionLabel';
import { programsContent } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Programs.css';

export function Programs() {
  const [activeProgram, setActiveProgram] = useState(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProgram(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (activeProgram) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeProgram]);

  return (
    <section id="gerakan" className="programs">
      <div className="container">
        <Reveal>
          <div className="programs__top-bar">
            <SectionLabel tone="dark">{programsContent.label}</SectionLabel>
            <span className="programs__index-tag">
              {programsContent.index} — {programsContent.tag}
            </span>
          </div>
        </Reveal>

        <div className="programs__header">
          <h2 className="programs__heading">
            <TextLineReveal>{programsContent.headingStart}</TextLineReveal>{' '}
            <TextLineReveal delay={0.1} className="programs__heading-italic">
              {programsContent.headingItalic}
            </TextLineReveal>{' '}
            <TextLineReveal delay={0.18}>{programsContent.headingEnd}</TextLineReveal>
          </h2>

          <Reveal delay={0.15}>
            <p className="programs__intro">{programsContent.intro}</p>
          </Reveal>
        </div>

        <div className="programs__grid">
          {programsContent.items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.1} className="programs__card-slot">
              <button
                type="button"
                className="program-card"
                onClick={() => setActiveProgram(item)}
                aria-label={`Pelajari lebih lanjut tentang ${item.title}`}
              >
                <div className="program-card__media">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="program-card__img"
                    loading="lazy"
                  />
                  <div className="program-card__media-scrim" aria-hidden="true" />
                  <span className="program-card__number">{item.number}</span>
                </div>

                <div className="program-card__body">
                  <div className="program-card__content-top">
                    <span className="program-card__subtitle">{item.subtitle}</span>
                    <h3 className="program-card__title">{item.title}</h3>
                    <p className="program-card__desc">{item.description}</p>
                  </div>

                  <div className="program-card__footer">
                    <span className="program-card__more">{programsContent.ctaCardLabel}</span>
                    <span className="program-card__arrow" aria-hidden="true">
                      <ArrowUpRight size={17} strokeWidth={2} />
                    </span>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeProgram && (
          <motion.div
            className="program-modal-backdrop"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-labelledby="program-modal-title"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProgram(null)}
          >
            <motion.div
              className="program-modal"
              initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="program-modal__close"
                aria-label="Tutup detail pelayanan"
                onClick={() => setActiveProgram(null)}
              >
                <X size={18} />
              </button>

              <div className="program-modal__media">
                <img src={activeProgram.image} alt={activeProgram.imageAlt} />
              </div>

              <div className="program-modal__content">
                <SectionLabel tone="lime">
                  {activeProgram.number} — {activeProgram.subtitle}
                </SectionLabel>
                <h3 id="program-modal-title" className="program-card__title">
                  {activeProgram.title}
                </h3>
                <p className="program-card__desc">{activeProgram.description}</p>
                <p className="program-modal__note">{activeProgram.detailNote}</p>
                <div>
                  <Button
                    href="#kontak"
                    variant="lime"
                    onClick={() => setActiveProgram(null)}
                  >
                    Tanya &amp; Terlibat
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
