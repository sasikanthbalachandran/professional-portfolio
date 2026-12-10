import { ArrowRight } from 'lucide-react';
import { flagship, projects } from '../data/projects';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { Section } from './Section';

const categories = [
  ['all', 'All Projects'],
  ['enterprise-ai', 'Enterprise AI'],
  ['applied-ai', 'Applied AI'],
  ['integration', 'Enterprise Integration'],
  ['platform', 'Platform Engineering'],
];

export function projectHref(root, id) {
  return `${root}work/${id}/`;
}

export function TechnologyLabels({ items }) {
  return <ul className="tags" aria-label="Technologies">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

function ProjectCard({ project, root, heading: Heading = 'h3' }) {
  const href = projectHref(root, project.id);
  return (
    <article className="project-card" id={project.id} data-project-item data-domain={project.domains.join(' ')}>
      <div className="project-copy">
        <p className="eyebrow">{project.category}</p>
        <Heading><a href={href}>{project.title}</a></Heading>
        <p className="project-context">{project.status}{project.organization && ` · ${project.organization}`}</p>
        <p>{project.summary}</p>
        <p className="project-contribution">{project.contribution}</p>
        <TechnologyLabels items={project.preview} />
        <a href={href} className="text-link case-link" aria-label={`Read case study on ${project.title}`}>
          Read case study <ArrowRight size={14} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export function Projects({ root }) {
  const featuredIds = ['forecasting', 'clearing-gateway', 'recommendations', 'release-engineering'];
  return (
    <Section
      id="projects"
      title="Featured Projects"
      action={<a className="text-link case-link" href={`${root}work/`}>View all projects <ArrowRight size={14} aria-hidden="true" /></a>}
    >
      <article className="featured-project" id={flagship.id}>
        <div className="featured-copy">
          <p className="eyebrow">{flagship.category}</p>
          <h3>{flagship.title}</h3>
          <p className="project-status"><span aria-hidden="true" className="status-dot" />{flagship.status}</p>
          <p className="feature-subtitle">{flagship.summary}</p>
          <p className="featured-capabilities">ServiceNow ingestion, scheduled reconciliation and authorization-aware retrieval design.</p>
          <a className="text-link case-link" href={projectHref(root, flagship.id)}>
            Explore the architecture <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>
        <ArchitectureDiagram projectId={flagship.id} instance="feature" compact expandable />
      </article>
      <div className="project-grid">
        {featuredIds.map((id) => <ProjectCard key={id} project={projects.find((project) => project.id === id)} root={root} />)}
      </div>
    </Section>
  );
}

export function ProjectCatalog({ root }) {
  return (
    <>
      <div className="project-filters js-control" role="group" aria-label="Filter projects by category">
        {categories.map(([id, label]) => (
          <button key={id} type="button" className={`filter-pill${id === 'all' ? ' is-active' : ''}`}
            data-project-filter={id} aria-pressed={id === 'all'}>{label}</button>
        ))}
      </div>
      <p className="visually-hidden" data-project-count role="status" />
      <div className="project-grid catalog-grid">
        {projects.map((project) => <ProjectCard key={project.id} project={project} root={root} heading="h2" />)}
      </div>
    </>
  );
}
