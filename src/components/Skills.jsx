import { skills } from '../data/skills';
import { Section } from './Section';

export function Skills() {
  return (
    <Section id="skills" title="Technical Skills" className="skills-section">
      <div className="skills-grid">
        {skills.map(({ title, scope, items }) => (
          <article className="skill-group content-panel" key={title}>
            <h3>{title}</h3>
            <ul className="tags skill-tags" role="list">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
            {scope && <p className="skills-scope">{scope}</p>}
          </article>
        ))}
      </div>
    </Section>
  );
}
