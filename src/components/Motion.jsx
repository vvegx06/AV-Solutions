import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

// Curvas de Epitafio: EASE para cortinas/recortes, EASE_OUT para apariciones.
export const EASE = [0.76, 0, 0.24, 1];
export const EASE_OUT = [0.16, 1, 0.3, 1];

/* Aparece al entrar en pantalla: fundido + desplazamiento lento. */
export function Reveal({ children, delay = 0, y = 40, className = '', as = 'div', ...rest }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1.4, ease: EASE_OUT, delay }}
      {...rest}
    >
      {children}
    </M>
  );
}

/*
 * Texto partido en letras que emergen desde una máscara.
 * `segments`: [['Texto normal '], ['texto en cursiva', true], ...]
 * `play` controla el arranque manual; con `inView` arranca al entrar en pantalla.
 */
export function SplitText({ segments, className = '', delay = 0, stagger = 0.025, play = true, inView = false }) {
  const full = segments.map(([t]) => t).join('');
  const anim = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }
    : { initial: 'hidden', animate: play ? 'show' : 'hidden' };

  // Palabras con su estilo (cursiva o no), conservando los espacios.
  const words = [];
  segments.forEach(([text, em]) => {
    text.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) words.push({ space: true });
      else words.push({ text: part, em });
    });
  });

  let i = 0;
  return (
    <motion.span className={`split ${className}`} {...anim}>
      <span className="sr-only">{full}</span>
      <span aria-hidden="true">
        {words.map((w, wi) =>
          w.space ? (
            <span className="split__space" key={wi}>
              {' '}
            </span>
          ) : (
            <span className={`split__word${w.em ? ' is-em' : ''}`} key={wi}>
              {[...w.text].map((ch) => {
                const idx = i++;
                return (
                  <span className="split__mask" key={idx}>
                    <motion.span
                      className="split__char"
                      variants={{
                        hidden: { y: '110%', rotate: 6, opacity: 0 },
                        show: { y: '0%', rotate: 0, opacity: 1 },
                      }}
                      transition={{ duration: 1.2, ease: EASE_OUT, delay: delay + idx * stagger }}
                    >
                      {ch}
                    </motion.span>
                  </span>
                );
              })}
            </span>
          )
        )}
      </span>
    </motion.span>
  );
}

/* Imagen que se descubre de abajo hacia arriba, con zoom que se asienta y parallax suave. */
export function ImageReveal({ src, alt = '', className = '', delay = 0, parallax = true }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], parallax ? ['-6%', '6%'] : ['0%', '0%']);
  // El recorte va en un hijo: Chrome descuenta el clip-path propio al calcular la intersección.
  return (
    <div ref={ref} className={`img-reveal ${className}`}>
      <motion.div
        className="img-reveal__clip"
        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={{ clipPath: inView ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)' }}
        transition={{ duration: 1.6, ease: EASE, delay }}
      >
        <motion.div className="img-reveal__inner" style={{ y }}>
          <motion.img
            src={src}
            alt={alt}
            loading="lazy"
            draggable="false"
            initial={{ scale: 1.35 }}
            animate={{ scale: inView ? (parallax ? 1.12 : 1) : 1.35 }}
            transition={{ duration: 2.4, ease: EASE_OUT, delay }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

/* Línea fina que se dibuja de izquierda a derecha. */
export function Rule({ delay = 0, className = '' }) {
  return (
    <motion.hr
      className={`rule ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.8, ease: EASE, delay }}
    />
  );
}

/* Párrafo cuyas palabras se iluminan conforme avanza el scroll. */
export function ScrollText({ children, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 50%'] });
  const words = children.split(' ');
  return (
    <p ref={ref} className={`scroll-text ${className}`}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </Word>
        ))}
      </span>
    </p>
  );
}

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span className="scroll-text__word" style={{ opacity }}>
      {children}
    </motion.span>
  );
}

const wrap = (min, max, v) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/* Cinta de texto infinita: acelera y cambia de sentido según la velocidad del scroll. */
export function Marquee({ children, speed = 2, className = '' }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 4], { clamp: false });
  const skew = useTransform(smooth, [-2000, 2000], [6, -6]);
  const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    let move = dir.current * speed * (delta / 1000);
    if (factor.get() < 0) dir.current = -1;
    else if (factor.get() > 0) dir.current = 1;
    move += dir.current * move * factor.get();
    baseX.set(baseX.get() + move);
  });

  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <motion.div className="marquee__track" style={{ x, skewX: skew }}>
        {[0, 1, 2, 3].map((i) => (
          <span key={i}>{children}</span>
        ))}
      </motion.div>
    </div>
  );
}

/* Letras gigantes que suben desde una máscara al entrar en pantalla. */
export function GiantWord({ text, className = '' }) {
  return (
    <motion.div className={`giant ${className}`} aria-hidden="true" initial="hidden" whileInView="show" viewport={{ once: true }}>
      {[...text].map((ch, i) => (
        <span className="split__mask" key={i}>
          <motion.span
            variants={{ hidden: { y: '100%' }, show: { y: '0%' } }}
            transition={{ duration: 1.4, ease: EASE_OUT, delay: i * 0.06 }}
          >
            {ch === ' ' ? ' ' : ch}
          </motion.span>
        </span>
      ))}
    </motion.div>
  );
}
