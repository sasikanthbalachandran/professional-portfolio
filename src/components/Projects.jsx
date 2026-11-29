import { Activity, ChartNoAxesCombined, ChevronDown, Database, Layers3, Search, ShieldCheck, Workflow } from 'lucide-react';
import { platform, projects } from '../data/profile';
import { Section } from './Section';

const architectureIcons = { source: Database, ingestion: Workflow, access: ShieldCheck, query: Search };
const projectIcons = { forecasting: ChartNoAxesCombined, recommendations: Layers3 };

export function Projects() {
  return (
    <Section id="projects" label="Selected work" title="Applied AI projects">
      <article className="featured-project">
        <div className="featured-grid">
          <div className="featured-copy">
            <p className="project-context">{platform.context}</p>
            <h3>{platform.title}</h3>
            <p>{platform.description}</p>
            <details className="project-details">
              <summary>Architecture and implementation <ChevronDown size={17} aria-hidden="true" /></summary>
              <dl>
                {platform.details.map(({ title, description }) => (
                  <div key={title}>
                    <dt>{title}</dt>
                    <dd>{description}</dd>
                  </div>
                ))}
              </dl>
            </details>
          </div>
          <figure className="architecture">
            <figcaption><Activity size={17} aria-hidden="true" /> Platform architecture</figcaption>
            <ul>
              {platform.architecture.map(({ title, detail, icon, inDesign }) => {
                const Icon = architectureIcons[icon];
                return (
                  <li key={title} className={inDesign ? 'in-design' : ''}>
                    <Icon size={20} aria-hidden="true" />
                    <div>
                      <strong>{title}</strong>
                      {inDesign && <span className="design-label">In design</span>}
                      <span className="architecture-detail">{detail}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </figure>
        </div>
      </article>
      <div className="project-grid">
        {projects.map(({ id, title, context, description, architecture, tags }) => {
          const Icon = projectIcons[id];
          return (
            <article className="project-card" key={id} id={id}>
              <span className="project-icon"><Icon size={22} aria-hidden="true" /></span>
              <p className="project-context">{context}</p>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul className="tags" aria-label="Technologies">
                {tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              <details className="project-details">
                <summary>Architecture decisions <ChevronDown size={17} aria-hidden="true" /></summary>
                <p>{architecture}</p>
              </details>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
