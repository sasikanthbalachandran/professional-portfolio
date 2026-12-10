export function Section({ id, title, eyebrow, subtitle, action, children, className = '' }) {
  return (
    <section className={`section ${className}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className="section-heading">
          <div>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h2 id={`${id}-title`}>{title}</h2>
            {subtitle && <p className="section-subtitle">{subtitle}</p>}
          </div>
          {action}
        </header>
        {children}
      </div>
    </section>
  );
}
