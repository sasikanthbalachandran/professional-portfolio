import { BadgeCheck } from 'lucide-react';
import { certifications, education } from '../data/profile';
import { Section } from './Section';

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications and education">
      <div className="credentials-grid">
        <div className="credential-highlight">
          <BadgeCheck size={26} aria-hidden="true" />
          <div><h3>Claude Certified Architect</h3><p>Professional, 2026</p></div>
        </div>
        {certifications.map(({ category, items }) => (
          <div className="credential-group" key={category}>
            <h3>{category}</h3>
            <ul className="credential-list">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
        <div className="credential-group education">
          <h3>Education</h3>
          <p><strong>{education.degree}</strong></p>
          <p>{education.school}</p>
          <p>{education.period}</p>
        </div>
      </div>
    </Section>
  );
}
