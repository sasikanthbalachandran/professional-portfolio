import { BadgeCheck } from 'lucide-react';
import { certifications, education, featuredCredential } from '../data/credentials';
import { Section } from './Section';

export function CredentialList({ compact = false }) {
  return (
    <div className="credential-layout">
      <div className="credential-highlight">
        <BadgeCheck size={32} strokeWidth={1.45} aria-hidden="true" />
        <div><h3>{featuredCredential.title}</h3><p>{featuredCredential.year}</p></div>
      </div>
      <div className="credential-groups">
        {certifications.map(({ category, items }) => (
          <div key={category}>
            <h3>{category}</h3>
            <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
        {!compact && (
          <div><h3>Education</h3><p>{education.degree}</p><p>{education.school}</p><p>{education.period}</p></div>
        )}
      </div>
    </div>
  );
}

export function Certifications({ root }) {
  return (
    <Section id="certifications" title="Professional Credentials" className="credentials-section">
      <CredentialList compact />
      <a className="button button-outline" href={`${root}credentials/`}>View Credentials & Education</a>
    </Section>
  );
}
