import { earlierExperience, experience } from '../data/experience';
import { Section } from './Section';

export function Timeline({ compact = false }) {
  const career = [...experience, ...earlierExperience];
  const Heading = compact ? 'h3' : 'h2';
  return (
    <ol className="timeline">
      {(compact ? experience : career).map(({ company, role, location, period, responsibilities, summary }) => (
        <li key={company}>
          <div className="timeline-meta">
            <p className="timeline-date">{period}{location && ` · ${location}`}</p>
            <Heading>{role}</Heading><p className="timeline-company">{company}</p>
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
      title="Professional Experience"
      action={<a className="text-link" href={`${root}experience/`}>Full career history →</a>}
    >
      <Timeline compact />
    </Section>
  );
}
