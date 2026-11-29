import { earlierExperience, experience } from '../data/profile';
import { Section } from './Section';

export function Experience() {
  return (
    <Section id="experience" title="Professional experience">
      <ol className="experience-list">
        {experience.map(({ company, role, location, period, responsibilities }) => (
          <li key={company}>
            <div className="experience-meta">
              <h3>{company}</h3>
              <p className="experience-role">{role}</p>
              <p>{period}</p>
              <p>{location}</p>
            </div>
            <ul className="responsibilities">
              {responsibilities.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </li>
        ))}
      </ol>
      <div className="earlier-career">
        <h3>Earlier roles</h3>
        <ul>
          {earlierExperience.map(({ company, role, period, summary }) => (
            <li key={company}>
              <div><h4>{company}</h4><p>{role}</p></div>
              <p>{period}</p>
              <p>{summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
