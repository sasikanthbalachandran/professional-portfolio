import { ArrowRight, MapPin } from 'lucide-react';
import { highlights, profile } from '../data/profile';

export function Hero({ root }) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <h1 id="hero-title">{profile.name}</h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-description">I design enterprise integrations, modernize business-critical platforms, and build applied AI systems. Over 13 years, my work has spanned banking, retail, and enterprise knowledge systems.</p>
            <div className="actions">
              <a className="button button-primary" href="#projects">View selected work <ArrowRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
          <figure className="portrait-frame">
            <img className="hero-portrait" src={`${root}${profile.portraitPath}`}
              srcSet={`${root}assets/portrait-480.jpg 480w, ${root}${profile.portraitPath} 800w`}
              sizes="(max-width: 640px) 76px, (max-width: 1023px) 160px, 220px"
              alt={`Portrait of ${profile.name}`} width="800" height="1000" fetchPriority="high" />
            <figcaption><MapPin size={15} aria-hidden="true" /> {profile.location}</figcaption>
          </figure>
        </div>
        <dl className="impact-strip">
          {highlights.map(({ value, label }) => (
            <div key={label}><dt>{value}</dt><dd>{label}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
