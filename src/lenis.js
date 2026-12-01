import Lenis from 'lenis';

// Instancia única de scroll suave, compartida por toda la app (igual que en Epitafio).
export const scroller = { lenis: null };

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initLenis() {
  if (reducedMotion()) return () => {};
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 1 });
  scroller.lenis = lenis;
  let id;
  const raf = (time) => {
    lenis.raf(time);
    id = requestAnimationFrame(raf);
  };
  id = requestAnimationFrame(raf);
  return () => {
    cancelAnimationFrame(id);
    lenis.destroy();
    scroller.lenis = null;
  };
}

export function lockScroll(locked) {
  document.body.style.overflow = locked ? 'hidden' : '';
  if (!scroller.lenis) return;
  locked ? scroller.lenis.stop() : scroller.lenis.start();
}

// Desplazamiento suave a un ancla (#id), compensando la altura del header fijo.
export function scrollToHash(hash) {
  const target = hash === '#inicio' || hash === '#' ? 0 : document.querySelector(hash);
  if (target === null) return;
  const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72;
  if (scroller.lenis) {
    scroller.lenis.scrollTo(target, { offset: target === 0 ? 0 : -header, duration: 1.6 });
  } else {
    const top = target === 0 ? 0 : target.getBoundingClientRect().top + window.scrollY - header;
    window.scrollTo({ top, behavior: reducedMotion() ? 'auto' : 'smooth' });
  }
  history.replaceState(null, '', hash);
}
