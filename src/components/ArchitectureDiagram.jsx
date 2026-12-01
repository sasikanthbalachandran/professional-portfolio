import { Maximize2, Minus, Plus, X } from 'lucide-react';
import { diagrams } from '../data/diagrams';

function DiagramGraphic({ projectId, instance }) {
  const diagram = diagrams[projectId];
  const id = `${projectId}-${instance}`;
  const [x, y, width, height] = diagram.boundary;

  return (
    <svg className="diagram-svg" viewBox={`0 0 384 ${diagram.height}`} role="img"
      aria-labelledby={`${id}-title ${id}-desc`}>
      <title id={`${id}-title`}>{diagram.title}</title>
      <desc id={`${id}-desc`}>{diagram.description}</desc>
      <defs>
        <marker id={`${id}-arrow`} viewBox="0 0 8 8" refX="7" refY="4"
          markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M1 1l5 3-5 3" fill="none" stroke="var(--diagram-stroke)" />
        </marker>
      </defs>
      <rect className="diagram-boundary" x={x} y={y} width={width} height={height} rx="8" />
      {diagram.headings?.map(([x, y, label]) => (
        <text className="diagram-lane" key={label} x={x} y={y} textAnchor="middle">{label}</text>
      ))}
      {diagram.edges.map(([path, type]) => (
        <path className={`diagram-edge ${type ?? ''}`} key={path} d={path} markerEnd={`url(#${id}-arrow)`} />
      ))}
      {diagram.nodes.map(([x, y, labels, type]) => (
        <g key={labels[0]} className={`diagram-node ${type ?? ''}`}>
          <rect x={x - 78} y={y - 18} width="156" height="36" rx="5" />
          <text x={x} y={y} dominantBaseline="central" textAnchor="middle">
            {labels.map((label, index) => (
              <tspan key={label} x={x} y={y + (index - (labels.length - 1) / 2) * 13}>{label}</tspan>
            ))}
          </text>
        </g>
      ))}
      {diagram.note && (
        <g className="diagram-governance">
          <rect x="11" y="292" width="362" height="35" rx="5" />
          <text x="192" y="305" textAnchor="middle">
            {diagram.note.map((line, index) => <tspan key={line} x="192" y={305 + index * 13}>{line}</tspan>)}
          </text>
        </g>
      )}
    </svg>
  );
}

export function ArchitectureDiagram({ projectId, instance, expandable = false, decorative = false }) {
  const { title, legend, description } = diagrams[projectId];
  const dialogId = `${projectId}-${instance}-dialog`;
  const caption = <span className="diagram-caption">Conceptual architecture</span>;

  if (decorative) {
    return <div className="diagram-thumbnail diagram-frame" aria-hidden="true"><DiagramGraphic projectId={projectId} instance={instance} /></div>;
  }

  return (
    <>
      <figure className="diagram-frame">
        <figcaption className="diagram-header">
          {caption}
          {expandable && <button className="icon-button js-control" type="button" data-open-diagram={dialogId}
            aria-label={`Expand ${title.toLowerCase()}`} title="Expand diagram"><Maximize2 size={17} aria-hidden="true" /></button>}
        </figcaption>
        <DiagramGraphic projectId={projectId} instance={instance} />
        {legend && <p className="diagram-legend"><span>Ingestion path</span><span>Query design</span></p>}
      </figure>
      {expandable && (
        <dialog className="diagram-dialog" id={dialogId} aria-labelledby={`${dialogId}-label`}>
          <div className="dialog-inner">
            <div className="dialog-heading">
              <h2 id={`${dialogId}-label`}>{title}</h2>
              <form method="dialog"><button className="icon-button" type="submit" aria-label="Close diagram" autoFocus><X size={22} aria-hidden="true" /></button></form>
            </div>
            <div className="diagram-scroll" tabIndex={0} role="region" aria-label="Zoomable diagram">
              <DiagramGraphic projectId={projectId} instance={`${instance}-large`} />
            </div>
            <div className="dialog-tools" role="group" aria-label="Diagram zoom">
              <button className="icon-button" type="button" data-zoom="-0.25" aria-label="Zoom out"><Minus size={17} aria-hidden="true" /></button>
              <button className="button button-outline" type="button" data-zoom="reset">Reset view</button>
              <button className="icon-button" type="button" data-zoom="0.25" aria-label="Zoom in"><Plus size={17} aria-hidden="true" /></button>
              <output className="zoom-level" aria-live="polite">100%</output>
            </div>
            <p className="dialog-description">{description}</p>
          </div>
        </dialog>
      )}
    </>
  );
}
