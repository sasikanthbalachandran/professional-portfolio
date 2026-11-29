import { ChevronDown } from 'lucide-react';
import { earlierExperience, experience } from '../data/profile';
import { Section } from './Section';

export function Experience() {
  return (
    <Section id="experience" label="Career" title="Enterprise delivery experience">
      <ol className="experience-list">
        {experience.map(({ company, role, location, period, summary, highlight }) => (
          <li key={company}>
            <p className="experience-meta">{period}<span>{location}</span></p>
            <div>
              <h3>{company}</h3>
              <p className="experience-role">{role}</p>
              <p>{summary}</p>
              {highlight && <p>{highlight}</p>}
            </div>
          </li>
        ))}
      </ol>
      <details className="earlier-career project-details">
        <summary>Earlier roles <ChevronDown size={17} aria-hidden="true" /></summary>
        <ul>
          {earlierExperience.map(({ company, role, period }) => (
            <li key={company}><span><strong>{company}</strong> · {role}</span><span>{period}</span></li>
          ))}
        </ul>
      </details>
    </Section>
  );
}
