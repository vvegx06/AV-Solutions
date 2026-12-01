import { motion } from 'framer-motion';
import { EASE, Reveal, SplitText } from './Motion.jsx';

/* Encabezado de sección: número + línea que se dibuja, y título que emerge letra a letra. */
export default function SectionHead({ number, label, title, aside, center = false }) {
  return (
    <div className={`section-head${aside ? ' section-head-row' : ''}${center ? ' is-center' : ''}`}>
      <div>
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="eyebrow-num">{number}</span>
          <motion.span
            className="eyebrow-line"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
          />
          {label}
        </motion.p>
        <h2>
          <SplitText segments={title} inView delay={0.1} stagger={0.02} />
        </h2>
      </div>
      {aside && (
        <Reveal as="p" className="section-aside" delay={0.4} y={20}>
          {aside}
        </Reveal>
      )}
    </div>
  );
}
