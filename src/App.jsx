import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { useLenis } from './hooks/useLenis';
import { useReducedMotion } from './hooks/useReducedMotion';
import { About } from './sections/About';
import { Community } from './sections/Community';
import { Contact } from './sections/Contact';
import { Hero } from './sections/Hero';
import { Marquee } from './sections/Marquee';
import { Programs } from './sections/Programs';
import { Scripture } from './sections/Scripture';

export default function App() {
  const prefersReduced = useReducedMotion();
  const lenisRef = useLenis(prefersReduced);

  // Smooth anchor scrolling integrated with Lenis
  useEffect(() => {
    const handleAnchorClick = (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;

      const targetEl = document.querySelector(hash);
      if (!targetEl) return;

      event.preventDefault();
      if (lenisRef.current && !prefersReduced) {
        lenisRef.current.scrollTo(targetEl, {
          offset: 0,
          duration: 1.25,
        });
      } else {
        targetEl.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, [lenisRef, prefersReduced]);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Langsung ke konten utama
      </a>

      <ScrollProgress />
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar />

      <main id="main-content">
        <Hero />
        <Marquee />
        <About />
        <Programs />
        <Scripture />
        <Community />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  );
}
