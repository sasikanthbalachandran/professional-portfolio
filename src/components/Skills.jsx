import { skills } from '../data/skills';
import { Section } from './Section';

export function Skills() {
  return (
    <Section id="skills" title="Technical Skills" className="skills-section">
      <div className="skills-grid">
        {skills.map(({ title, scope, items }) => (
          <article key={title}>
            <h3>{title}</h3>
            {scope && <p className="skills-scope">{scope}</p>}
            <p>{items.join(' · ')}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
