import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from 'lucide-react';
import { Button } from '../components/Button';
import { Reveal, TextLineReveal } from '../components/Reveal';
import { SectionLabel } from '../components/SectionLabel';
import { contactContent } from '../data/content';
import './Contact.css';

const socialIcons = {
  Instagram: Instagram,
  YouTube: Youtube,
  Facebook: Facebook,
};

const detailIcons = [Mail, Phone, MapPin];

export function Contact() {
  return (
    <section id="kontak" className="contact">
      <div className="contact__ambient" aria-hidden="true" />

      <div className="container contact__inner">
        <div className="contact__hero">
          <Reveal>
            <SectionLabel tone="lime">{contactContent.label}</SectionLabel>
          </Reveal>

          <h2 className="contact__heading">
            <TextLineReveal>{contactContent.headingStart}</TextLineReveal>{' '}
            <TextLineReveal delay={0.12} className="contact__heading-italic">
              {contactContent.headingItalic}
            </TextLineReveal>
          </h2>

          <Reveal delay={0.16}>
            <p className="contact__desc">{contactContent.description}</p>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="contact__cta-row">
              <Button
                href={contactContent.ctaPrimary.href}
                variant="lime"
                title={contactContent.ctaPrimary.placeholderNote}
              >
                {contactContent.ctaPrimary.label}
              </Button>
              <Button
                href={contactContent.ctaSecondary.href}
                variant="outline-light"
                title={contactContent.ctaSecondary.placeholderNote}
              >
                {contactContent.ctaSecondary.label}
              </Button>
            </div>
          </Reveal>
        </div>

        <div id="kontak-info" className="contact__grid">
          <Reveal delay={0.1}>
            <div>
              <h3 className="contact__col-title">Informasi Kontak</h3>
              <ul className="contact__info-list">
                {contactContent.contactDetails.map((detail, idx) => {
                  const Icon = detailIcons[idx] || Mail;
                  return (
                    <li key={detail.label} className="contact__info-item">
                      <span className="contact__info-label">
                        <Icon size={14} aria-hidden="true" />
                        <span>{detail.label}</span>
                      </span>
                      <span
                        className={`contact__info-value ${
                          detail.isPlaceholder ? 'contact__info-value--placeholder' : ''
                        }`}
                      >
                        {detail.value}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div>
              <h3 className="contact__col-title">Media Sosial</h3>
              <ul className="contact__socials">
                {contactContent.socials.map((social) => {
                  const Icon = socialIcons[social.name] || ArrowUpRight;
                  return (
                    <li key={social.name}>
                      <a
                        href={social.url}
                        className="contact__social-link"
                        aria-label={`${social.name} Perkantas Salatiga (${social.handle})`}
                      >
                        <div className="contact__social-left">
                          <span className="contact__social-icon" aria-hidden="true">
                            <Icon size={18} />
                          </span>
                          <div>
                            <div className="contact__social-name">{social.name}</div>
                            <div className="contact__social-handle">{social.handle}</div>
                          </div>
                        </div>
                        <ArrowUpRight
                          size={17}
                          className="contact__social-arrow"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
