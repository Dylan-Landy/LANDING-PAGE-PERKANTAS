import { ArrowUp, ArrowUpRight, Facebook, Instagram, Youtube } from 'lucide-react';
import {
  contactContent,
  footerContent,
  navigationLinks,
  programsContent,
  siteMetadata,
} from '../data/content';
import './Footer.css';

const socialIcons = {
  Instagram: Instagram,
  YouTube: Youtube,
  Facebook: Facebook,
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand-wrap">
            <div className="footer__brand-row">
              <span className="footer__mark" aria-hidden="true">
                PS
              </span>
              <div>
                <span className="footer__brand-name">{siteMetadata.brandName}</span>
                <span className="footer__location">{siteMetadata.locationLabel}</span>
              </div>
            </div>
            <p className="footer__statement">{footerContent.statement}</p>
          </div>

          <a href="#top" className="footer__back-top" aria-label="Kembali ke atas halaman">
            <span>Kembali ke atas</span>
            <span className="footer__back-icon" aria-hidden="true">
              <ArrowUp size={15} strokeWidth={2.2} />
            </span>
          </a>
        </div>

        <div className="footer__grid">
          <div className="footer__col">
            <h3 className="footer__col-title">Navigasi</h3>
            <nav aria-label="Navigasi footer">
              <ul className="footer__list">
                {navigationLinks.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="footer__link">
                      <span>{item.label}</span>
                      <ArrowUpRight size={14} className="footer__link-arrow" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="footer__col">
            <h3 className="footer__col-title">Pilar Gerakan</h3>
            <ul className="footer__list">
              {programsContent.items.map((program) => (
                <li key={program.id}>
                  <a href="#gerakan" className="footer__pillar-link">
                    <span className="footer__pillar-num">{program.number}</span>
                    <span className="footer__pillar-text">
                      <span className="footer__pillar-title">{program.title}</span>
                      <span className="footer__pillar-sub">{program.subtitle}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__col-title">Kontak &amp; Kanal</h3>
            <ul className="footer__contact-list">
              {contactContent.contactDetails.map((detail) => (
                <li key={detail.label} className="footer__contact-item">
                  <span className="footer__contact-label">{detail.label}</span>
                  <span
                    className={`footer__contact-val ${
                      detail.isPlaceholder ? 'footer__contact-val--placeholder' : ''
                    }`}
                  >
                    {detail.value}
                  </span>
                </li>
              ))}
            </ul>

            <div className="footer__socials" aria-label="Media sosial Perkantas Salatiga">
              {contactContent.socials.map((social) => {
                const Icon = socialIcons[social.name] || ArrowUpRight;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    className="footer__social-pill"
                    aria-label={`${social.name} Perkantas Salatiga (${social.handle})`}
                    title={`${social.name}: ${social.handle}`}
                  >
                    <Icon size={15} aria-hidden="true" />
                    <span>{social.name}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © {currentYear} {footerContent.copyright} · {siteMetadata.shortTag}
          </p>
          <p className="footer__placeholder-note">{footerContent.note}</p>
        </div>
      </div>
    </footer>
  );
}
