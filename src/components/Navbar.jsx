import { ArrowDownToLine, Briefcase, Compass, Mail, Menu, Moon, Sun, X, History } from 'lucide-react';
import { profile } from '../data/profile';

const sections = [
  { label: 'Overview', id: 'top', Icon: Compass },
  { label: 'Selected Work', id: 'projects', Icon: Briefcase },
  { label: 'Career', id: 'experience', Icon: History },
  { label: 'Contact', id: 'contact', Icon: Mail },
];

const pageToSection = {
  home: 'top',
  project: 'projects',
  experience: 'experience',
  credentials: 'experience',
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
          {sections.map(({ label, id, Icon }) => (
            <a key={id} data-section={id} href={`${isHome ? '' : root}#${id}`}
              aria-current={id === activeSection ? 'location' : undefined}>
              <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
              {label}
            </a>
          ))}
        </nav>

        <div className="left-nav-footer">
          <a className="button button-outline nav-resume" href={`${root}${profile.resumePath}`} download>
            <ArrowDownToLine size={17} aria-hidden="true" /> Résumé
          </a>
          <button className="icon-button js-control theme-toggle" type="button" aria-label="Switch to dark theme">
            <Moon className="moon" size={17} aria-hidden="true" /><Sun className="sun" size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="nav-backdrop" aria-hidden="true" />
    </>
  );
}
