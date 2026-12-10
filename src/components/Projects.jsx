import { flagship, selectedProjects } from '../data/projects';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { Section } from './Section';

const aiProjectIds = new Set(['enterprise-ai', 'forecasting', 'recommendations']);

export function projectHref(root, id) {
  return `${root}work/${id}/`;
}

export function TechnologyLabels({ items }) {
  return <ul className="tags" aria-label="Technologies">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

function ProjectCard({ project, root }) {
  const href = projectHref(root, project.id);
  const domain = aiProjectIds.has(project.id) ? 'ai' : 'integration';
  const contextLabel = `${project.organization ?? 'Independent'} · ${project.period}`;
  return (
    <article className="project-card" id={project.id} data-project-item data-domain={domain}>
      <ArchitectureDiagram projectId={project.id} instance="card" decorative />
      <div className="project-copy">
        <div className="project-header-meta">
          <p className="eyebrow">{project.category}</p>
          <span className="project-context-pill">{contextLabel}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="project-status">{project.status}</p>
        <p className="project-summary">{project.summary}</p>
        <p className="project-contribution"><strong>Contribution:</strong> {project.contribution}</p>
        <TechnologyLabels items={project.preview} />
        <a href={href} className="text-link" aria-label={`Read case study on ${project.title}`}>Read Case Study →</a>
      </div>
    </article>
  );
}

export function Projects({ root }) {
  const href = projectHref(root, flagship.id);
  return (
    <Section
      id="projects"
      title="Selected Work"
      subtitle="Case studies in applied AI, retail analytics, and enterprise integration."
      className="work-section"
    >
      <div className="project-filters js-control" role="group" aria-label="Filter projects by domain">
        <button type="button" className="filter-pill is-active" data-project-filter="all" aria-pressed="true">All (5)</button>
        <button type="button" className="filter-pill" data-project-filter="ai" aria-pressed="false">Applied AI (3)</button>
        <button type="button" className="filter-pill" data-project-filter="integration" aria-pressed="false">Enterprise Integration (2)</button>
      </div>
      <article className="featured-project" id={flagship.id} data-project-item data-domain="ai">
        <div className="featured-copy">
          <div className="project-header-meta">
            <p className="eyebrow">{flagship.category}</p>
            <span className="project-context-pill">Independent · {flagship.period}</span>
          </div>
          <h3>{flagship.title}</h3>
          <p className="feature-subtitle">{flagship.summary}</p>
          <p className="project-status"><span aria-hidden="true" className="status-dot" />{flagship.status}</p>
          <p><strong>Contribution:</strong> {flagship.contribution}</p>
          <ul className="feature-capabilities">
            <li>Event-driven ingestion and source reconciliation</li>
            <li>Authorization-aware retrieval and hybrid search design</li>
            <li>Modular connector and model boundaries</li>
          </ul>
          <div className="actions">
            <a href={href} className="button button-primary">Read Case Study</a>
          </div>
          <p className="ownership">{flagship.ownership}</p>
        </div>
        <ArchitectureDiagram projectId={flagship.id} instance="feature" expandable />
      </article>
      <div className="project-grid">
        {selectedProjects.map((project) => <ProjectCard key={project.id} project={project} root={root} />)}
      </div>
    </Section>
  );
}
