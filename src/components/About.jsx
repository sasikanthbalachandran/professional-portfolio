const pillars = [
  {
    title: 'Integration & Modernization',
    detail: 'API-led and event-driven architectures, legacy platform upgrades, and standardized CI/CD release pipelines.',
  },
  {
    title: 'Applied AI & Knowledge Systems',
    detail: 'Retrieval-augmented generation, hybrid search, predictive analytics integration, and modular LLM orchestration.',
  },
  {
    title: 'Governance & Reliability',
    detail: 'Authorization-aware data access, explicit system boundaries, observability, and repeatable operational recovery.',
  },
];

export function About() {
  return (
    <section id="about" className="section about-band" aria-labelledby="about-title">
      <div className="container">
        <div className="editorial-grid">
          <div>
            <h2 id="about-title">What I work on</h2>
          </div>
          <div className="prose">
            <p>I connect systems and data, with a focus on secure access, maintainable services, and reliable operations.</p>
          </div>
        </div>
        <div className="pillar-grid" aria-label="Core engineering focus">
          {pillars.map(({ title, detail }) => (
            <div className="pillar-card" key={title}>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
