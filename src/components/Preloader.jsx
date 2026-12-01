import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { EASE, EASE_OUT } from './Motion.jsx';

const NAME = 'Andrés Vega';

/* Pantalla de carga: el nombre emerge letra a letra, el contador sube y el telón se levanta. */
export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0);
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    let raf;
    const start = performance.now();
    const DURATION = 1700;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => done.current(), 300);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <motion.div
      className="preloader"
      exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      transition={{ duration: 1.1, ease: EASE }}
      aria-hidden="true"
    >
      <div className="preloader__corner preloader__corner--tl">Portafolio</div>
      <div className="preloader__corner preloader__corner--tr">Desarrollo web · UX/UI</div>
      <div className="preloader__corner preloader__corner--bl">© {new Date().getFullYear()}</div>

      <motion.div className="preloader__logo" exit={{ y: -50, opacity: 0 }} transition={{ duration: 0.7, ease: EASE }}>
        {[...NAME].map((l, i) => (
          <span className="split__mask" key={i}>
            <motion.span
              className={`preloader__letter${i >= 7 ? ' is-em' : ''}`}
              initial={{ y: '120%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.1 + i * 0.06 }}
            >
              {l === ' ' ? ' ' : l}
            </motion.span>
          </span>
        ))}
      </motion.div>

      <div className="preloader__bar">
        <motion.span style={{ scaleX: count / 100 }} />
      </div>
      <div className="preloader__count">{String(count).padStart(3, '0')}</div>
    </motion.div>
  );
}
