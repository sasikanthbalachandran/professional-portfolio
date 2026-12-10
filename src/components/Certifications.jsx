import { ArrowRight, BadgeCheck } from 'lucide-react';
import { certifications, education, featuredCredential } from '../data/credentials';
import { Section } from './Section';

export function CredentialList({ compact = false }) {
  const Heading = compact ? 'h3' : 'h2';
  return (
    <div className="credential-layout">
      <div className="credential-highlight content-panel">
        <span className="credential-icon" aria-hidden="true"><BadgeCheck size={22} strokeWidth={1.6} /></span>
        <div>
          <p className="eyebrow">Featured Credential</p>
          <Heading>{featuredCredential.title}</Heading>
          <p className="credential-meta">{featuredCredential.issuer} · {featuredCredential.year}</p>
        </div>
      </div>
      <div className="credential-groups">
        {certifications.map(({ category, items }) => (
          <div className="credential-group content-panel" key={category}>
            <Heading>{category}</Heading>
            <ul role="list">{items.map(({ title, issuer }) => (
              <li key={title}>
                <p>{title}</p>
                <p className="credential-meta">{issuer}</p>
              </li>
            ))}</ul>
          </div>
        ))}
        <div className="credential-group content-panel">
          <Heading>Education</Heading>
          <p>{education.degree}</p>
          <p className="credential-meta">{education.school}</p>
          <p className="credential-meta">{education.period}</p>
        </div>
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
      action={<a className="text-link case-link" href={`${root}credentials/`}>View credentials <ArrowRight size={14} aria-hidden="true" /></a>}
    >
      <CredentialList compact />
    </Section>
  );
}
