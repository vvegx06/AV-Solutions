import { motion } from 'framer-motion';
import SectionHead from './SectionHead.jsx';
import { Reveal } from './Motion.jsx';
import { skills } from '../data.js';

export default function Skills() {
  return (
    <section id="skills" className="section section-tinted">
      <div className="container">
        <SectionHead number="04" label="Skills" title={[['Stack '], ['tecnológico', true], ['.']]} />

        <div className="skills-grid">
          {skills.map((s, si) => (
            <Reveal key={s.title} className={`skill-card${s.wide ? ' skill-card-wide' : ''}`} delay={(si % 2) * 0.1} y={40}>
              <h3>{s.title}</h3>
              <motion.ul
                className="pills"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              >
                {s.items.map((item, i) => (
                  <motion.li
                    key={item}
                    variants={{ hidden: { opacity: 0, scale: 0.7, y: 12 }, show: { opacity: 1, scale: 1, y: 0 } }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.25 + i * 0.05 }}
                  >
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
