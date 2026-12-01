import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';
import { EASE_OUT, Reveal } from './Motion.jsx';
import { profile } from '../data.js';

const methods = [
  { key: 'email', icon: 'mail', label: 'Correo', value: profile.email, href: `mailto:${profile.email}` },
  { key: 'phone', icon: 'phone', label: 'Celular', value: profile.phone, href: `tel:${profile.phoneHref}` },
];

export default function Contact() {
  const [copied, setCopied] = useState(null);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (m) => {
    try {
      await navigator.clipboard.writeText(m.value);
      setCopied(m.key);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(null), 2000);
    } catch {
      window.location.href = m.href;
    }
  };

  return (
    <section id="contacto" className="section">
      <div className="container">
        <Reveal className="contact-card" y={60}>
          <SectionHead
            center
            number="05"
            label="Contacto"
            title={[['¿Tienes un proyecto o una '], ['oportunidad', true], [' en mente?']]}
          />
          <Reveal as="p" className="contact-sub" delay={0.3} y={20}>
            Estoy abierto a prácticas, colaboraciones y posiciones en desarrollo web o UX/UI.
            Escríbeme o llámame y conversemos.
          </Reveal>

          <motion.ul
            className="contact-methods"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          >
            {methods.map((m, i) => (
              <motion.li
                key={m.key}
                className="method"
                variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }}
                transition={{ duration: 1.2, ease: EASE_OUT, delay: 0.4 + i * 0.1 }}
              >
                <a className="method-link" href={m.href}>
                  <span className="method-icon">
                    <Icon name={m.icon} />
                  </span>
                  <span className="method-text">
                    <span className="method-label">{m.label}</span>
                    <span className="method-value">{m.value}</span>
                  </span>
                </a>
                <button
                  className={`method-copy${copied === m.key ? ' is-copied' : ''}`}
                  type="button"
                  onClick={() => copy(m)}
                  aria-label={`Copiar ${m.label.toLowerCase()}`}
                >
                  <Icon name={copied === m.key ? 'check' : 'copy'} />
                  <span className="method-copy-label" aria-live="polite">
                    {copied === m.key ? 'Copiado' : 'Copiar'}
                  </span>
                </button>
              </motion.li>
            ))}
          </motion.ul>
        </Reveal>
      </div>
    </section>
  );
}
