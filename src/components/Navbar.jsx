import { Download, Menu, Moon, Sun } from 'lucide-react';
import { navItems, profile } from '../data/profile';

export function Navbar({ root, page }) {
  return (
    <header className="site-header">
      <nav className="container nav-inner" aria-label="Main navigation">
        <a className="brand" href={page === 'home' ? '#top' : root} aria-label={`${profile.name} home`}>
          <span className="monogram" aria-hidden="true">SB</span><span className="brand-name">{profile.name}</span>
        </a>
        <div className="nav-links" id="navigation-links">
          {navItems.map(([label, id]) => (
            <a key={id} data-section={id} href={`${page === 'home' ? '' : root}#${id}`}
              aria-current={page === 'home' && id === 'top' ? 'location' : undefined}>{label}</a>
          ))}
        </div>
        <div className="nav-actions">
          <button className="icon-button js-control theme-toggle" type="button" aria-label="Switch to dark theme">
            <Moon className="moon" size={17} aria-hidden="true" /><Sun className="sun" size={17} aria-hidden="true" />
          </button>
          <a className="button button-outline nav-resume" href={`${root}${profile.resumePath}`} download>
            <Download size={15} aria-hidden="true" /> Resume
          </a>
          <button className="icon-button js-control menu-toggle" type="button" aria-controls="navigation-links"
            aria-expanded="false" aria-label="Open menu"><Menu size={21} aria-hidden="true" /></button>
        </div>
      </nav>
    </header>
  );
}
