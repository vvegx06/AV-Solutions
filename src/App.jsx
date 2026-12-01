import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Education from './components/Education.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';
import Preloader from './components/Preloader.jsx';
import { GiantWord, Marquee, Rule } from './components/Motion.jsx';
import { initLenis, lockScroll, scrollToHash } from './lenis.js';
import { profile } from './data.js';

const MARQUEE_WORDS = ['Desarrollo web', 'UX/UI', 'React', 'Shopify', 'Bases de datos', 'Next.js', 'Ciberseguridad'];

// Marca la sección visible en el menú.
function useScrollSpy() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return active;
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const active = useScrollSpy();

  // Scroll suave (Lenis) y bloqueo mientras se muestra el preloader.
  useEffect(() => initLenis(), []);
  useEffect(() => lockScroll(!loaded), [loaded]);

  // Los enlaces internos (#seccion) usan el scroll suave con compensación del header.
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute('href').length < 2) return;
      e.preventDefault();
      scrollToHash(a.getAttribute('href'));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{!loaded && <Preloader onDone={() => setLoaded(true)} />}</AnimatePresence>

      <a className="skip-link" href="#main">
        Saltar al contenido
      </a>
      <Header active={active} ready={loaded} />
      <main id="main">
        <Hero ready={loaded} />
        <Marquee speed={1.6} className="marquee--big">
          {MARQUEE_WORDS.map((w, i) => (
            <span key={w}>
              {i % 2 ? <em>{w}</em> : w}
              <i>✦</i>
            </span>
          ))}
        </Marquee>
        <About />
        <Projects />
        <Education />
        <Skills />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="container">
          <GiantWord text={profile.name} className="footer-giant" />
          <Rule className="footer-rule" />
          <div className="footer-inner">
            <p>
              © {new Date().getFullYear()} {profile.name} · AV Solutions
            </p>
            <a className="back-top" href="#inicio">
              Volver arriba ↑
            </a>
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
}
