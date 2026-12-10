import { ArrowDownToLine, Award, Briefcase, Compass, History, Layers3, Mail, Menu, Moon, Sun, Terminal, UserRound, X } from 'lucide-react';
import { profile } from '../data/profile';

const groups = [
  { title: 'Profile', items: [
    { label: 'Overview', id: 'top', Icon: Compass },
    { label: 'About Me', id: 'about', Icon: UserRound },
    { label: 'Architecture Expertise', id: 'expertise', Icon: Layers3 },
  ] },
  { title: 'Portfolio', items: [
    { label: 'Featured Projects', id: 'projects', Icon: Briefcase },
    { label: 'Professional Experience', id: 'experience', Icon: History },
    { label: 'Technical Skills', id: 'skills', Icon: Terminal },
    { label: 'Certifications', id: 'certifications', Icon: Award },
  ] },
  { title: 'Connect', items: [{ label: 'Contact', id: 'contact', Icon: Mail }] },
];

const pageToSection = {
  home: 'top',
  project: 'projects',
  work: 'projects',
  experience: 'experience',
  credentials: 'certifications',
  insight: 'projects',
};

export function Navbar({ root, page }) {
  const isHome = page === 'home';
  const activeSection = pageToSection[page];
  const homeHref = isHome ? '#top' : root;

  return (
    <>
      <header className="mobile-header">
        <div className="mobile-header-inner">
          <a className="brand" href={homeHref}>{profile.name}</a>
          <button className="icon-button js-control menu-toggle" type="button"
            aria-controls="navigation-links" aria-expanded="false" aria-label="Open menu">
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="left-nav-panel" id="navigation-links">
        <div className="left-nav-brand-row">
          <a className="brand" href={homeHref} data-section="top">
            <span className="monogram" aria-hidden="true">SB</span>
            <span>{profile.name}</span>
          </a>
          <button className="icon-button js-control menu-close" type="button" aria-label="Close menu">
            <X size={21} aria-hidden="true" />
          </button>
        </div>

        <nav className="left-nav-links" aria-label="Portfolio">
          {groups.map(({ title, items }) => (
            <div className="nav-group" key={title}>
              <p>{title}</p>
              <ul>{items.map(({ label, id, Icon }) => (
                <li key={id}>
                  <a data-section={id} href={`${isHome ? '' : root}#${id}`}
                    aria-current={id === activeSection ? 'location' : undefined}>
                    <Icon size={16} strokeWidth={1.7} aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}</ul>
            </div>
          ))}
        </nav>

        <div className="left-nav-footer">
          <a className="button button-outline nav-resume" href={`${root}${profile.resumePath}`} download>
            <ArrowDownToLine size={16} aria-hidden="true" /> Download Resume
          </a>
          <div className="nav-utilities">
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={profile.github}>GitHub</a>
            <button className="icon-button js-control theme-toggle" type="button" aria-label="Switch to dark theme">
              <Moon className="moon" size={16} aria-hidden="true" /><Sun className="sun" size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      <div className="nav-backdrop" aria-hidden="true" />
    </>
  );
}
