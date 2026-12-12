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
        <div className="community__top">
          <div className="community__heading-col">
            <Reveal>
              <SectionLabel tone="light">{communityContent.label}</SectionLabel>
            </Reveal>

            <h2 className="community__heading">
              <TextLineReveal>{communityContent.headingStart}</TextLineReveal>{' '}
              <TextLineReveal delay={0.12} className="community__heading-italic">
                {communityContent.headingItalic}
              </TextLineReveal>
            </h2>
          </div>

          <Reveal delay={0.16} className="community__copy-col">
            <p className="community__desc">{communityContent.description}</p>
            <Button href={communityContent.ctaHref} variant="dark">
              {communityContent.ctaLabel}
            </Button>
          </Reveal>
        </div>

        <div className="community__gallery">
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
              <figcaption className="community__caption">{wideImage.caption}</figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.2}>
            <figure className="community__figure community__figure--offset">
              <div className="community__frame community__frame--tall">
                <img
                  src={tallImage.src}
                  alt={tallImage.alt}
                  className="community__img"
                  loading="lazy"
                />
              </div>
              <figcaption className="community__caption">{tallImage.caption}</figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
