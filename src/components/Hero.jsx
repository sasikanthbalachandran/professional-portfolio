import { BadgeCheck, FileDown, MapPin } from 'lucide-react';
import { highlights, profile } from '../data/profile';

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-role">{profile.role}</p>
            <h1 id="hero-title">{profile.name}</h1>
            <p className="hero-description">
              I design applied AI solutions for enterprise environments. Over 13 years in
              banking and retail integration have taught me how to take a solution from
              service design and architecture review through release and operations.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View case studies</a>
              <a className="button button-outline" href={profile.resumePath} download>
                <FileDown size={17} aria-hidden="true" /> Download resume
              </a>
            </div>
            <div className="hero-meta">
              <p><MapPin size={17} aria-hidden="true" /> {profile.location}. Open to remote roles in India.</p>
              <a href="#certifications"><BadgeCheck size={17} aria-hidden="true" /> Claude Certified Architect, Professional</a>
            </div>
          </div>
          <img className="hero-portrait" src={profile.portraitPath} alt={profile.name} width="1122" height="1402" fetchPriority="high" />
        </div>
        <dl className="impact-strip">
          {highlights.map(({ value, label }) => (
            <div key={label}>
              <dt>{value}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
