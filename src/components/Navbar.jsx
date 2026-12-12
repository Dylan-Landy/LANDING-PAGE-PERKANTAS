import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navigationLinks, siteMetadata } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Navbar.css';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a href="#top" className="navbar__brand" aria-label="Beranda Perkantas Salatiga">
            <span className="navbar__mark" aria-hidden="true">
              PS
            </span>
            <span className="navbar__brand-text">
              <span className="navbar__brand-title">{siteMetadata.brandName}</span>
              <span className="navbar__brand-sub">{siteMetadata.locationLabel}</span>
            </span>
          </a>

          <nav aria-label="Navigasi utama">
            <ul className="navbar__links">
              {navigationLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="navbar__link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar__actions">
            <a href="#kontak" className="navbar__cta">
              <span>Terhubung</span>
              <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="navbar__toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-menu"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi mobile"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Menu mobile">
              <ul className="mobile-menu__nav">
                {navigationLinks.map((item, idx) => (
                  <motion.li
                    key={item.href}
                    className="mobile-menu__item"
                    initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.08 + idx * 0.06,
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <a
                      href={item.href}
                      className="mobile-menu__link"
                      onClick={handleLinkClick}
                    >
                      <span>{item.label}</span>
                      <span className="mobile-menu__index">0{idx + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="mobile-menu__footer">
              <p className="mobile-menu__tagline">
                Bertumbuh bersama dalam Firman dan komunitas. Diutus untuk mengasihi sesama.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
