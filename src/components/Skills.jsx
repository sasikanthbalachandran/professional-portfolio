import { Brain, Cloud, Database, Network, ShieldCheck, Users } from 'lucide-react';
import { expertise } from '../data/expertise';
import { Section } from './Section';

const icons = { brain: Brain, cloud: Cloud, data: Database, network: Network, shield: ShieldCheck, lead: Users };

export function Skills() {
  return (
    <Section
      id="skills"
      title="Architecture & Engineering Expertise"
      className="skills-section"
    >
      <div className="expertise-grid">
        {expertise.map(({ title, icon, items }) => {
          const Icon = icons[icon];
          return (
            <article className="expertise-group" key={title}>
              <div className="expertise-icon">
                <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
