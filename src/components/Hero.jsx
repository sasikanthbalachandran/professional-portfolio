import { BadgeCheck, FileDown, MapPin } from 'lucide-react';
import { highlights, profile } from '../data/profile';

export function Hero() {
  return (
    <section className="container hero" id="top" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="kicker"><span className="kicker-line" />{profile.role}</p>
          <h1 id="hero-title">Sasikanth<br />Balachandran<span>.</span></h1>
          <p className="hero-description">
            I design AI solutions that fit into enterprise systems. I bring 13+ years in
            integration and delivery across banking and retail, with recent work in
            conversational AI, forecasting and permission-aware retrieval.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work</a>
            <a className="button button-outline" href={profile.resumePath} download>
              <FileDown size={17} aria-hidden="true" /> Download résumé
            </a>
          </div>
          <p className="location"><MapPin size={16} aria-hidden="true" /> {profile.location} · Open to remote India roles</p>
        </div>
        <figure className="hero-portrait">
          <img src={profile.portraitPath} alt={profile.name} width="1122" height="1402" fetchPriority="high" />
          <figcaption>
            <BadgeCheck size={22} aria-hidden="true" />
            <span><strong>Claude Certified Architect</strong><small>Professional · 2026</small></span>
          </figcaption>
        </figure>
      </div>
      <dl className="impact-strip">
        {highlights.map(({ value, label }) => (
          <div key={label}>
            <dt>{value}</dt>
            <dd>{label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
