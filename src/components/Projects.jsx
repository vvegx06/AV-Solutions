import { useRef, useState } from 'react';
import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';
import { ImageReveal, Reveal } from './Motion.jsx';
import { projects } from '../data.js';

export default function Projects() {
  // En móvil la lista es un carrusel deslizable; los puntos muestran la tarjeta actual.
  const track = useRef(null);
  const [current, setCurrent] = useState(0);

  const onScroll = () => {
    const el = track.current;
    const card = el?.firstElementChild;
    if (!card) return;
    const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || 0);
    setCurrent(Math.min(projects.length - 1, Math.round(el.scrollLeft / step)));
  };

  const goTo = (i) => {
    track.current?.children[i]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
  };

  return (
    <section id="proyectos" className="section section-tinted">
      <div className="container">
        <SectionHead
          number="02"
          label="Proyectos"
          title={[['Trabajo '], ['seleccionado', true], ['.']]}
          aside="Tiendas en línea reales, en producción, diseñadas y desarrolladas en Shopify."
        />

        <div className="projects" ref={track} onScroll={onScroll}>
          {projects.map((p, i) => (
            <Reveal as="article" key={p.title} className="project" delay={i * 0.12} y={80}>
              <a
                className="project-media"
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visitar ${p.title}`}
              >
                <div className="browser-bar" aria-hidden="true">
                  <span className="dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="url">{p.domain}</span>
                </div>
                <ImageReveal className="project-shot" src={p.image} alt={`Página de inicio de ${p.title}`} delay={0.2 + i * 0.12} parallax={false} />
                <span className="project-cta" aria-hidden="true">
                  Ver sitio <Icon name="external" />
                </span>
              </a>

              <div className="project-body">
                <p className="project-kicker">
                  <span className="project-index">{String(i + 1).padStart(2, '0')}</span>
                  {p.kicker}
                </p>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <ul className="tags">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <a className="link-arrow" href={p.url} target="_blank" rel="noopener noreferrer">
                  Visitar sitio <Icon name="external" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="carousel-dots" role="group" aria-label="Proyectos">
          {projects.map((p, i) => (
            <button
              key={p.title}
              type="button"
              className={i === current ? 'is-active' : ''}
              aria-label={`Ver ${p.title}`}
              aria-current={i === current ? 'true' : undefined}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
