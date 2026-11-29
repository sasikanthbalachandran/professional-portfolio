import { skills } from '../data/profile';
import { Section } from './Section';

export function Skills() {
  return (
    <Section id="skills" label="Technical expertise" title="Tools and architecture">
      <div className="skills-grid">
        {skills.map(({ title, description, items }) => (
          <article className="skill-card" key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
            <ul className="tags" aria-label={title}>
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
