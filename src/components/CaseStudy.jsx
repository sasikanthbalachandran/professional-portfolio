import { projects } from '../data/projects';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { projectHref, TechnologyLabels } from './Projects';

const sections = [
  ['context', 'Context'],
  ['architecture', 'Architecture'],
  ['decisions', 'Decisions & Trade-offs'],
  ['technologies', 'Technologies'],
  ['outcomes', 'Outcomes'],
];

function CaseNav() {
  return (
    <nav className="case-index content-panel" aria-label="Case study sections">
      <p>On this page</p>
      <ul role="list">{sections.map(([id, title]) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}</ul>
    </nav>
  );
}

export function CaseStudy({ project, root }) {
  const { id, title, category, status, period, summary, context, role, architecture,
    ownership, capabilities, decisions, technologies, outcome, future } = project;

  return (
    <article className="case-study">
      <header className="container case-header">
        <a className="text-link back-link" href={`${root}work/`}>← All case studies</a>
        <div className={`case-heading content-panel${ownership ? ' has-ownership' : ''}`}>
          <div>
            <p className="eyebrow">{category}</p>
            <h1>{title}</h1>
            <p className="page-lead">{summary}</p>
            <p className="case-meta"><strong>{status}</strong>{period && <span>{period}</span>}</p>
          </div>
          {ownership && (
            <div className="case-ownership">
              <p className="eyebrow">Project ownership</p>
              <p>{ownership}</p>
            </div>
          )}
        </div>
      </header>
      <div className="container case-layout">
        <CaseNav />
        <div className="case-content">
          <section id="context" className="case-context">
            <div className="prose content-panel">
              <h2>Business context</h2><p>{context}</p>
            </div>
            <div className="prose content-panel">
              <h2>My role and contribution</h2><p>{role}</p>
            </div>
          </section>
          <section id="architecture" className="prose">
            <h2>Architecture overview</h2><p>{architecture}</p>
            <div className="case-architecture-grid">
              <div><ArchitectureDiagram projectId={id} instance="case" expandable /></div>
              <div className="capability-groups">
                {capabilities.map(({ label, items }) => (
                  <div key={label}><h3>{label}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></div>
                ))}
              </div>
            </div>
          </section>
          <section id="decisions" className="prose">
            <h2>Architecture decisions and trade-offs</h2>
            <dl className="decision-list">
              {decisions.map(([name, decision, tradeoff]) => (
                <div key={name}><dt>{name}</dt><dd><p>{decision}</p><p><strong>Trade-off</strong> {tradeoff}</p></dd></div>
              ))}
            </dl>
          </section>
          <section id="technologies" className="prose">
            <h2>Technology ecosystem</h2>
            <div className="technology-groups">
              {technologies.map(({ label, items }) => <div key={label}><h3>{label}</h3><TechnologyLabels items={items} /></div>)}
            </div>
          </section>
          <section id="outcomes" className="prose">
            <h2>Outcomes and evaluation</h2><p>{outcome}</p>
            {future && <><h3>Current focus</h3><p>{future}</p></>}
          </section>
          <section className="prose related-projects">
            <h2>Related projects</h2>
            <ul>{projects.filter((candidate) => candidate.id !== id).map((candidate) => (
              <li key={candidate.id}><a className="text-link" href={projectHref(root, candidate.id)}>{candidate.title}</a></li>
            ))}</ul>
          </section>
        </div>
      </div>
    </article>
  );
}
