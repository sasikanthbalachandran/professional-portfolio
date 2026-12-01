import { earlierExperience, experience } from '../data/experience';
import { Section } from './Section';

export function Timeline({ compact = false }) {
  const career = [...experience, ...earlierExperience];
  return (
    <ol className="timeline">
      {(compact ? experience : career).map(({ company, role, location, period, responsibilities, summary }) => (
        <li key={company}>
          <div className="timeline-meta">
            <p className="timeline-date">{period}{location && ` · ${location}`}</p>
            <h3>{role}</h3><p className="timeline-company">{company}</p>
          </div>
          {compact || summary ? <p>{summary ?? responsibilities[0]}</p> : (
            <ul>{responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
          )}
        </li>
      ))}
    </ol>
  );
}

export function Experience({ root }) {
  return (
    <Section id="experience" title="Professional Journey">
      <Timeline compact />
      <a className="button button-outline" href={`${root}experience/`}>View Full Experience</a>
    </Section>
  );
}
