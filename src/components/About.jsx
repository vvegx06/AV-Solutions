import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';
import { Reveal, ScrollText } from './Motion.jsx';
import { focusAreas, profile } from '../data.js';

export default function About() {
  return (
    <section id="sobre" className="section">
      <div className="container">
        <div className="about-grid">
          <SectionHead
            number="01"
            label="Sobre mí"
            title={[['Tecnología con '], ['criterio de diseño', true], ['.']]}
          />

          <div className="about-body">
            <ScrollText className="lead">
              Soy estudiante de Ingeniería en Sistemas de Computación en la Universidad Fidélitas,
              apasionado por la tecnología y por crear soluciones digitales que funcionen bien y se vean
              aún mejor.
            </ScrollText>
            <Reveal as="p" y={24}>
              Me enfoco en el desarrollo web y el diseño UX/UI, con una base sólida en bases de datos y
              un interés creciente en ciberseguridad. Disfruto aprender constantemente, enfrentar nuevos
              retos y convertir ideas en productos funcionales y atractivos.
            </Reveal>
            <Reveal as="p" y={24} delay={0.1}>
              Actualmente busco ampliar mi experiencia profesional en <strong>desarrollo web</strong> o{' '}
              <strong>UX/UI</strong>, aportando a equipos que valoren el detalle y la calidad.
            </Reveal>
            <Reveal delay={0.2} y={16}>
              <a className="link-arrow" href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">
                Ver mi experiencia en LinkedIn <Icon name="external" />
              </a>
            </Reveal>
          </div>
        </div>

        <ul className="focus-grid">
          {focusAreas.map((f, i) => (
            <Reveal as="li" key={f.title} className="focus-card" delay={i * 0.08} y={50}>
              <span className="focus-icon">
                <Icon name={f.icon} />
              </span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
