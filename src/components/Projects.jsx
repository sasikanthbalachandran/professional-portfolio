import { projects } from '../data/profile';
import { Section } from './Section';

export function Projects() {
  return (
    <Section id="projects" title="Project case studies">
      <div className="case-layout">
        <nav className="case-index" aria-label="Project case studies">
          <p>On this page</p>
          <ul>
            {projects.map(({ id, title }) => (
              <li key={id}><a href={`#${id}`}>{title}</a></li>
            ))}
          </ul>
        </nav>
        <div className="case-list">
          {projects.map(({ id, title, context, period, status, description, architecture, details, tags }) => (
            <article className="case-study" key={id} id={id} aria-labelledby={`${id}-title`}>
              <header className="case-header">
                <div className="case-meta">
                  <span className="status">{status}</span>
                  <span>{context}</span>
                  <span>{period}</span>
                </div>
                <h3 id={`${id}-title`}>{title}</h3>
                <p>{description}</p>
              </header>
              {architecture && (
                <figure className="architecture">
                  <figcaption>Platform components</figcaption>
                  <ul>
                    {architecture.map(({ title: component, detail }) => (
                      <li key={component}><strong>{component}</strong><span>{detail}</span></li>
                    ))}
                  </ul>
                </figure>
              )}
              <dl className="case-details">
                {details.map(({ title: decision, description: detail }) => (
                  <div key={decision}><dt>{decision}</dt><dd>{detail}</dd></div>
                ))}
              </dl>
              <ul className="tags" aria-label="Technologies">
                {tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
