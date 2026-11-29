import { BadgeCheck } from 'lucide-react';
import { certifications, education } from '../data/profile';
import { Section } from './Section';

export function Certifications() {
  return (
    <Section id="certifications" label="Credentials" title="Certifications and education">
      <div className="credentials-grid">
        <div className="credential-highlight">
          <BadgeCheck size={29} aria-hidden="true" />
          <h3>Claude Certified Architect</h3>
          <p>Professional · 2026</p>
        </div>
        <div>
          <ul className="credential-list">
            {certifications.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="education">
            <strong>{education.degree}</strong>
            <p>{education.school} · {education.period}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
