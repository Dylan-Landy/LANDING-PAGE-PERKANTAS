import { footerContent, navigationLinks, siteMetadata } from '../data/content';
import './Footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand-wrap">
            <span className="footer__brand-name">{siteMetadata.brandName}</span>
            <p className="footer__statement">{footerContent.statement}</p>
          </div>

          <nav aria-label="Navigasi footer">
            <ul className="footer__nav">
              {navigationLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="footer__link editorial-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer__bottom">
          <p>
            © {currentYear} {footerContent.copyright}
          </p>
          <p className="footer__placeholder-note">{footerContent.note}</p>
        </div>
      </div>
    </footer>
  );
}
