import { BadgeCheck } from 'lucide-react';
import { certifications, education, featuredCredential } from '../data/credentials';
import { Section } from './Section';

export function CredentialList({ compact = false, root = './' }) {
  const Heading = compact ? 'h3' : 'h2';
  return (
    <div className="credential-layout">
      <div className="credential-lead">
        <div className="credential-highlight">
          <BadgeCheck size={32} strokeWidth={1.45} aria-hidden="true" />
          <div>
            <p className="eyebrow">Featured Credential</p>
            <Heading>{featuredCredential.title}</Heading>
            <p>{featuredCredential.issuer} · {featuredCredential.year}</p>
          </div>
        </div>
        {compact && (
          <div className="credential-education-summary">
            <Heading>Education</Heading>
            <p>{education.degree}</p>
            <p className="muted-meta">{education.school} · {education.period}</p>
          </div>
        )}
        {compact && (
          <a className="button button-outline" href={`${root}credentials/`}>View Credentials & Education</a>
        )}
      </div>
      <div className="credential-groups">
        {certifications.map(({ category, items }) => (
          <div key={category}>
            <Heading>{category}</Heading>
            <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
        {!compact && (
          <div><Heading>Education</Heading><p>{education.degree}</p><p>{education.school}</p><p>{education.period}</p></div>
        )}
      </div>
    </div>
  );
}

export function Certifications({ root }) {
  return (
    <Section
      id="certifications"
      title="Certifications & Education"
      className="credentials-section"
    >
      <CredentialList compact root={root} />
    </Section>
  );
}
