import { flagship, selectedProjects } from '../data/projects';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { Section } from './Section';

export function projectHref(root, id) {
  return `${root}work/${id}/`;
}

export function TechnologyLabels({ items }) {
  return <ul className="tags" aria-label="Technologies">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

function ProjectCard({ project, root }) {
  const href = projectHref(root, project.id);
  return (
    <article className="project-card" id={project.id}>
      <ArchitectureDiagram projectId={project.id} instance="card" decorative />
      <div className="project-copy">
        <p className="eyebrow">{project.category}</p>
        <h3><a href={href}>{project.title}</a></h3>
        <p className="project-status">{project.status}</p>
        <p>{project.summary} {project.contribution}</p>
        <TechnologyLabels items={project.preview} />
        <a href={href} className="text-link" aria-label={`Read case study on ${project.title}`}>Read Case Study</a>
      </div>
    </article>
  );
}

export function Projects({ root }) {
  const href = projectHref(root, flagship.id);
  return (
    <Section id="projects" title="Selected Work" className="work-section">
      <article className="featured-project" id={flagship.id}>
        <div className="featured-copy">
          <p className="eyebrow">{flagship.category}</p>
          <h3>{flagship.title}</h3>
          <p className="feature-subtitle">{flagship.summary}</p>
          <p className="project-status"><span aria-hidden="true" className="status-dot" />{flagship.status}</p>
          <p>{flagship.contribution}</p>
          <ul className="feature-capabilities">
            <li>Event-driven ingestion and source reconciliation</li>
            <li>Authorization-aware retrieval and hybrid search design</li>
            <li>Modular connector and model boundaries</li>
          </ul>
          <div className="actions">
            <a href={href} className="button button-primary">Read Case Study</a>
            <a href={`${href}#architecture`} className="text-link">Explore Architecture</a>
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
