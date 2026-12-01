import { BadgeCheck, Download, MapPin } from 'lucide-react';
import { highlights, profile } from '../data/profile';
import { featuredCredential } from '../data/credentials';

export function Hero({ root }) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Enterprise Architecture · Applied AI</p>
            <h1 id="hero-title">{profile.name}</h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-description">I design secure, scalable and reliable technology solutions that connect enterprise systems, data and artificial intelligence. With over 13 years of enterprise technology experience, I bring together integration architecture, platform engineering and applied AI to solve complex business challenges.</p>
            <div className="actions">
              <a className="button button-primary" href="#projects">Explore My Work</a>
              <a className="button button-outline" href={`${root}${profile.resumePath}`} download>
                <Download size={16} aria-hidden="true" /> Download Résumé
              </a>
            </div>
            <div className="hero-meta">
              <a className="credential-link" href="#certifications"><BadgeCheck size={17} aria-hidden="true" />{featuredCredential.title}</a>
              <div className="social-links"><a href={profile.linkedin}>LinkedIn</a><a href={profile.github}>GitHub</a></div>
            </div>
          </div>
          <figure className="portrait-frame">
            <img className="hero-portrait" src={`${root}${profile.portraitPath}`}
              srcSet={`${root}assets/portrait-480.jpg 480w, ${root}${profile.portraitPath} 800w`}
              sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 900px) 34vw, 416px"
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
