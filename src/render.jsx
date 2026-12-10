import { renderToStaticMarkup } from 'react-dom/server';
import App from './App';
import { profile } from './data/profile';
import { siteUrl, socialImage } from './routes';

function Metadata({ route, root }) {
  const canonical = new URL(route.path, siteUrl).href;
  const image = new URL(socialImage, siteUrl).href;
  const isHome = route.kind === 'home';
  const person = {
    '@type': 'Person',
    '@id': `${siteUrl}#person`,
    name: profile.name,
    url: siteUrl,
    jobTitle: profile.role,
    description: profile.description,
    knowsAbout: profile.positioning.split(' · '),
    image: new URL(profile.portraitPath, siteUrl).href,
    sameAs: [profile.linkedin, profile.github],
  };
  const profileData = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': siteUrl,
    url: siteUrl,
    name: route.title,
    description: route.description,
    mainEntity: person,
  };
  const projectData = route.kind === 'project' ? {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: route.heading,
    description: route.description,
    url: canonical,
    author: person,
    about: route.project.category,
  } : null;
  const structuredData = isHome ? profileData : projectData;

  return (
    <>
      <title>{route.title}</title>
      <meta name="description" content={route.description} />
      <meta name="author" content={profile.name} />
      <link rel="canonical" href={canonical} />
      <link rel="icon" type="image/png" href={`${root}assets/favicon.png`} />
      <meta property="og:title" content={route.title} />
      <meta property="og:description" content={route.description} />
      <meta property="og:type" content={isHome ? 'profile' : 'website'} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${profile.name} · ${profile.role}`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={route.title} />
      <meta name="twitter:description" content={route.description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={`${profile.name} · ${profile.role}`} />
      {structuredData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replaceAll('<', '\\u003c') }} />}
    </>
  );
}

export function renderPage(template, route) {
  const depth = route.path.split('/').filter(Boolean).length;
  const root = depth ? '../'.repeat(depth) : './';
  return template
    .replaceAll(/(href|src)="\.\/assets\//g, `$1="${root}assets/`)
    .replace('<!-- page:metadata -->', () => renderToStaticMarkup(<Metadata route={route} root={root} />))
    .replace('<!-- page:content -->', () => renderToStaticMarkup(<App route={route} root={root} />));
}
