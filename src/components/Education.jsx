import { motion } from 'framer-motion';
import SectionHead from './SectionHead.jsx';
import { EASE, EASE_OUT, Reveal } from './Motion.jsx';
import { certificates, education } from '../data.js';

export default function Education() {
  return (
    <section id="educacion" className="section">
      <div className="container">
        <SectionHead number="03" label="Educación" title={[['Formación y '], ['certificaciones', true], ['.']]} />

        <div className="edu-grid">
          <ol className="timeline">
            {/* Línea vertical que se dibuja de arriba hacia abajo */}
            <motion.span
              className="timeline-line"
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: '0px 0px -20% 0px' }}
              transition={{ duration: 1.8, ease: EASE }}
            />
            {education.map((e, i) => (
              <Reveal as="li" key={e.title} className="timeline-item" delay={i * 0.15} y={50}>
                <div className="timeline-top">
                  <span className={`badge${e.live ? ' badge-live' : ''}`}>
                    {e.live && <span className="live-dot" aria-hidden="true" />}
                    {e.badge}
                  </span>
                  <span className="timeline-meta">{e.meta}</span>
                </div>
                <h3>{e.title}</h3>
                <p className="institution">{e.institution}</p>
                <p>{e.text}</p>
              </Reveal>
            ))}
          </ol>

          <Reveal className="certs" delay={0.15} y={50}>
            <h3 className="certs-title">Certificaciones</h3>
            <motion.ul
              className="cert-list"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            >
              {certificates.map((c, i) => (
                <motion.li
                  key={c.name}
                  variants={{ hidden: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0 } }}
                  transition={{ duration: 1, ease: EASE_OUT, delay: 0.3 + i * 0.08 }}
                >
                  <span className="cert-org">{c.org}</span>
                  <span className="cert-name">{c.name}</span>
                </motion.li>
              ))}
            </motion.ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
