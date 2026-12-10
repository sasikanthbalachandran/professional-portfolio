import { ArrowRight, MapPin } from 'lucide-react';
import { highlights, profile } from '../data/profile';

export function Hero({ root }) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-grid">
          <img className="hero-portrait" src={`${root}${profile.portraitPath}`}
            srcSet={`${root}assets/portrait-480.jpg 480w, ${root}${profile.portraitPath} 800w`}
            sizes="(max-width: 640px) 80px, 112px"
            alt={`Portrait of ${profile.name}`} width="800" height="1000" fetchPriority="high" />
          <div className="hero-identity">
            <p className="eyebrow">Enterprise technology &amp; applied AI</p>
            <h1 id="hero-title">{profile.name}</h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-location"><MapPin size={15} aria-hidden="true" /> {profile.location}</p>
          </div>
          <div className="hero-intro">
            <p className="hero-description">{profile.introduction}</p>
            <div className="actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={15} aria-hidden="true" /></a>
              <a className="button button-outline" href="#contact">Contact me</a>
            </div>
          </div>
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
