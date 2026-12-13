import { ArrowUpRight } from 'lucide-react';
import { Button } from '../components/Button';
import { Reveal, TextLineReveal } from '../components/Reveal';
import { SectionLabel } from '../components/SectionLabel';
import { communityContent } from '../data/content';
import './Community.css';

export function Community() {
  const [wideImage, tallImage] = communityContent.images;

  return (
    <section id="cerita" className="community">
      <div className="container">
        <Reveal>
          <div className="community__top-bar">
            <SectionLabel tone="light">{communityContent.label}</SectionLabel>
            <span className="community__index-tag">
              {communityContent.index} — {communityContent.tag}
            </span>
          </div>
        </Reveal>

        <div className="community__top">
          <div className="community__heading-col">
            <h2 className="community__heading">
              <TextLineReveal>{communityContent.headingStart}</TextLineReveal>{' '}
              <TextLineReveal delay={0.12} className="community__heading-italic">
                {communityContent.headingItalic}
              </TextLineReveal>
            </h2>
          </div>

          <Reveal delay={0.14} className="community__copy-col">
            <p className="community__desc">{communityContent.description}</p>
            <Button href={communityContent.ctaHref} variant="dark">
              {communityContent.ctaLabel}
            </Button>
          </Reveal>
        </div>

        <div className="community__gallery">
          <div className="community__left-col">
            <Reveal delay={0.08}>
              <figure className="community__figure">
                <div className="community__frame community__frame--wide">
                  <img
                    src={wideImage.src}
                    alt={wideImage.alt}
                    className="community__img"
                    loading="lazy"
                  />
                </div>
                <figcaption className="community__figcaption">
                  <span className="community__caption-meta">
                    {wideImage.number} — {wideImage.tag}
                  </span>
                  <p className="community__caption">{wideImage.caption}</p>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="community__highlight">
                <div className="community__highlight-body">
                  <span className="community__highlight-label">
                    <span className="community__highlight-dot" aria-hidden="true" />
                    {communityContent.highlightTitle}
                  </span>
                  <p className="community__highlight-text">
                    {communityContent.highlightText}
                  </p>
                </div>
                <a
                  href={communityContent.ctaHref}
                  className="community__highlight-link"
                  aria-label="Mari terhubung bersama Perkantas Salatiga"
                >
                  <span>Mari Berkenalan</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="community__right-col">
            <figure className="community__figure">
              <div className="community__frame community__frame--tall">
                <img
                  src={tallImage.src}
                  alt={tallImage.alt}
                  className="community__img"
                  loading="lazy"
                />
              </div>
              <figcaption className="community__figcaption">
                <span className="community__caption-meta">
                  {tallImage.number} — {tallImage.tag}
                </span>
                <p className="community__caption">{tallImage.caption}</p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
