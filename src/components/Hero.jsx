import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Icon from './Icon.jsx';
import { EASE, EASE_OUT, SplitText } from './Motion.jsx';
import { profile, stats } from '../data.js';

const socialLinks = [
  { name: 'linkedin', label: 'LinkedIn' },
  { name: 'github', label: 'GitHub' },
  { name: 'instagram', label: 'Instagram' },
];

const TITLE = [['Diseño y desarrollo '], ['experiencias web', true], [' con atención al detalle.']];

// Aparición escalonada controlada por `ready` (cuando termina el preloader).
const fadeUp = (ready, delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: ready ? { opacity: 1, y: 0 } : {},
  transition: { duration: 1.2, ease: EASE_OUT, delay },
});

export default function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  // Parallax al hacer scroll: el texto sube y se desvanece, el avatar baja más lento.
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const avatarY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const avatarRotate = useTransform(scrollYProgress, [0, 1], [0, -8]);

  return (
    <section id="inicio" className="hero" ref={ref}>
      <div className="container hero-grid">
        <motion.div className="hero-copy" style={{ y: copyY, opacity: fade }}>
          <motion.a
            className="status-pill"
            href={`tel:${profile.phoneHref}`}
            aria-label={`Llamar al ${profile.phone}`}
            {...fadeUp(ready, 0.1)}
          >
            <span className="live-dot" aria-hidden="true" />
            {profile.phone}
          </motion.a>

          <h1 className="hero-title">
            <SplitText segments={TITLE} play={ready} delay={0.2} stagger={0.018} />
          </h1>

          <motion.p className="hero-lead" {...fadeUp(ready, 0.9)}>
            Hola, soy <strong>{profile.name}</strong> — estudiante de Ingeniería en Sistemas y
            desarrollador web enfocado en UX/UI. Creo sitios claros, rápidos y agradables de usar.
          </motion.p>

          <motion.div className="hero-actions" {...fadeUp(ready, 1.05)}>
            <a className="btn btn-dark" href="#proyectos">
              Ver proyectos <Icon name="arrow" />
            </a>
            <a className="btn btn-outline" href={profile.cv} download="Curriculum Andres Vega.pdf">
              Descargar CV <Icon name="download" />
            </a>
          </motion.div>

          <ul className="socials" aria-label="Redes sociales">
            {socialLinks.map((s, i) => (
              <motion.li key={s.name} {...fadeUp(ready, 1.2 + i * 0.08)}>
                <a
                  className="social-btn"
                  href={profile.socials[s.name]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                >
                  <Icon name={s.name} />
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div className="hero-visual" style={{ y: avatarY, rotate: avatarRotate }}>
          <motion.div
            className="avatar-wrap"
            initial={{ clipPath: 'circle(0% at 50% 50%)' }}
            animate={ready ? { clipPath: 'circle(75% at 50% 50%)' } : {}}
            transition={{ duration: 1.6, ease: EASE, delay: 0.15 }}
          >
            <div className="avatar">
              <motion.img
                src={profile.avatar}
                alt={`Ilustración de ${profile.name}`}
                width="560"
                height="560"
                initial={{ scale: 1.4, rotate: -6 }}
                animate={ready ? { scale: 1, rotate: 0 } : {}}
                transition={{ duration: 2.2, ease: EASE_OUT, delay: 0.15 }}
              />
            </div>
          </motion.div>
          <motion.span
            className="avatar-ring"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={ready ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.6, ease: EASE_OUT, delay: 0.6 }}
          />
          <motion.span className="float-chip chip-1" {...chipIn(ready, 1.1)}>
            <span className="chip-dot pink" /> UX/UI Design
          </motion.span>
          <motion.span className="float-chip chip-2" {...chipIn(ready, 1.25)}>
            <span className="chip-dot blue" /> Web Development
          </motion.span>
        </motion.div>
      </div>

      <div className="container">
        <motion.ul className="stats" {...fadeUp(ready, 1.3)}>
          {stats.map((s) => (
            <li key={s.label}>
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

function chipIn(ready, delay) {
  return {
    initial: { opacity: 0, scale: 0.6, y: 10 },
    animate: ready ? { opacity: 1, scale: 1, y: 0 } : {},
    transition: { type: 'spring', stiffness: 260, damping: 18, delay },
  };
}
