import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { EASE, EASE_OUT } from './Motion.jsx';
import { lockScroll } from '../lenis.js';
import { navLinks } from '../data.js';

export default function Header({ active, ready }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [entered, setEntered] = useState(false);
  const lastY = useRef(0);

  // Se oculta al bajar y reaparece al subir (o al volver arriba del todo).
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (Math.abs(y - lastY.current) < 6) return;
      setHidden(y > lastY.current && y > 140);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    // Cierra el menú si la pantalla pasa a tamaño escritorio.
    const mq = window.matchMedia('(min-width: 861px)');
    const onMq = (e) => e.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    lockScroll(true);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
      lockScroll(false);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <motion.header
      className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}
      initial={{ y: '-100%', opacity: 0 }}
      animate={!ready ? {} : hidden && !open ? 'hidden' : 'shown'}
      variants={{
        shown: {
          y: '0%',
          opacity: 1,
          // La primera vez entra lento al cargar la página; luego reaparece rápido.
          transition: entered ? { duration: 0.6, ease: EASE_OUT } : { duration: 1.2, ease: EASE_OUT, delay: 0.3 },
        },
        hidden: { y: '-110%', opacity: 1, transition: { duration: 0.5, ease: EASE } },
      }}
      onAnimationComplete={() => ready && setEntered(true)}
    >
      <div className="container header-inner">
        <a className="brand" href="#inicio" onClick={close} aria-label="Andrés Vega — inicio">
          <span className="brand-mark">AV</span>
          <span className="brand-name">Andrés Vega</span>
        </a>

        <nav className="nav" id="nav" aria-label="Navegación principal">
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`nav-link${active === l.id ? ' is-active' : ''}`}
              aria-current={active === l.id ? 'true' : undefined}
              onClick={close}
            >
              {l.label}
            </a>
          ))}
          <a className="btn btn-dark btn-sm nav-cta" href="#contacto" onClick={close}>
            Contacto
          </a>
        </nav>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="nav"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
    </motion.header>
  );
}
