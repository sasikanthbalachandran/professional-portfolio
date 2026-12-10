import { about } from '../data/profile';
import { Section } from './Section';

export function About() {
  return (
    <Section id="about" title="About Me" className="about-band">
      <p className="about-summary">My career spans hands-on integration engineering, solution design and technical leadership in banking and retail.</p>
      <details className="about-details">
        <summary>More about my background</summary>
        <div className="about-copy">
          {about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </details>
    </Section>
  );
}
