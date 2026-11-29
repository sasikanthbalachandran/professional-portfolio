export function Section({ id, title, children }) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-title`}>
      <div className="container">
        <h2 className="section-heading" id={`${id}-title`}>{title}</h2>
        {children}
      </div>
    </section>
  );
}
