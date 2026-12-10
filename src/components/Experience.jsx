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
          {summary ? <p>{summary}</p> : (
            <ul>{(compact ? responsibilities.slice(0, 2) : responsibilities).map((item) => <li key={item}>{item}</li>)}</ul>
          )}
        </li>
      ))}
    </ol>
  );
}

export function Experience({ root }) {
  return (
    <Section
      id="experience"
      title="Career"
      subtitle="Recent architecture and technical leadership roles."
    >
      <div className="actions career-actions">
        <a className="text-link" href="#skills">Expertise</a>
        <a className="text-link" href="#certifications">Credentials</a>
      </div>
      <Timeline compact />
      <a className="button button-outline" href={`${root}experience/`}>View full career timeline</a>
    </Section>
  );
}
