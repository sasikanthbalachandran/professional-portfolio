import { About } from './components/About';
import { CaseStudy } from './components/CaseStudy';
import { Certifications, CredentialList } from './components/Certifications';
import { Experience, Timeline } from './components/Experience';
import { Expertise } from './components/Expertise';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectCatalog, Projects } from './components/Projects';
import { ResumeContact } from './components/ResumeContact';
import { Skills } from './components/Skills';
import { profile } from './data/profile';
import { insights } from './data/insights';

function Home({ root }) {
  return (
    <>
      <Hero root={root} />
      <About />
      <Expertise />
      <Projects root={root} />
      {insights.length > 0 && (
        <section className="section" id="insights" aria-labelledby="insights-title">
          <div className="container prose">
            <h2 id="insights-title">Architecture Insights</h2>
            <ul>{insights.map(({ id, title }) => (
              <li key={id}><a className="text-link" href={`${root}insights/${id}/`}>{title}</a></li>
            ))}</ul>
          </div>
        </section>
      )}
      <Experience root={root} />
      <Skills />
      <Certifications root={root} />
      <ResumeContact root={root} />
    </>
  );
}

function DetailPage({ route, root, children }) {
  return (
    <article>
      <header className="page-header">
        <div className="container">
          <a className="text-link back-link" href={`${root}#${route.anchor}`}>← {route.backLabel}</a>
          <h1>{route.heading}</h1><p className="page-lead">{route.description}</p>
        </div>
      </header>
      <div className="container section detail-content">{children}</div>
    </article>
  );
}

export default function App({ route, root }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="app-shell">
        <Navbar root={root} page={route.kind} />
        <div className="app-content">
          <main id="main" tabIndex={-1}>
            {route.kind === 'home' && <Home root={root} />}
            {route.kind === 'project' && <CaseStudy project={route.project} root={root} />}
            {route.kind === 'work' && <DetailPage route={route} root={root}><ProjectCatalog root={root} /></DetailPage>}
            {route.kind === 'experience' && <DetailPage route={route} root={root}><Timeline /></DetailPage>}
            {route.kind === 'credentials' && <DetailPage route={route} root={root}><CredentialList /></DetailPage>}
            {route.kind === 'insight' && (
              <DetailPage route={route} root={root}>
                <p className="eyebrow"><time dateTime={route.insight.published}>{route.insight.published}</time></p>
                <div className="prose">{route.insight.sections.map(({ heading, paragraphs }) => (
                  <section key={heading}><h2>{heading}</h2>{paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>
                ))}</div>
              </DetailPage>
            )}
          </main>
          <footer className="site-footer">
            <div className="container footer-inner">
              <div><p><strong>{profile.name}</strong></p><p>{profile.role}</p></div>
              <div><p>© {new Date().getUTCFullYear()} {profile.name}</p></div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}
