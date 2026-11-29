import { useEffect, useState } from 'react';
import { FileDown, Menu, Moon, Sun, X } from 'lucide-react';
import { navItems, profile } from '../data/profile';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    try {
      return window.localStorage.getItem('theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try {
      window.localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      // The selected theme still applies when storage is unavailable.
    }
  }, [dark]);

  return (
    <header className="site-header">
      <nav className="container nav-inner" aria-label="Main navigation">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <span aria-hidden="true">SB</span><span>{profile.name}</span>
        </a>
        <div className={open ? 'nav-links is-open' : 'nav-links'} id="navigation-links">
          {navItems.map(({ label, href }) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </div>
        <div className="nav-actions">
          <button className="icon-button" type="button" onClick={() => setDark(!dark)}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>
            {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <a className="button button-outline nav-resume" href={profile.resumePath} download>
            <FileDown size={16} aria-hidden="true" /> Resume
          </a>
          <button className="icon-button menu-toggle" type="button" onClick={() => setOpen(!open)}
            aria-controls="navigation-links" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </nav>
    </header>
  );
}
