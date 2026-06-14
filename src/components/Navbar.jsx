import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { navItems, profile } from '../data/profile';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.theme === 'dark' || (!localStorage.theme && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.theme = dark ? 'dark' : 'light';
  }, [dark]);

  const headerClass = dark
    ? 'border-slate-800 bg-slate-950/94 text-white shadow-[0_1px_0_rgba(255,255,255,0.04)]'
    : 'border-slate-200 bg-white/92 text-slate-950 shadow-sm';
  const navLinkClass = dark
    ? 'border-transparent text-slate-300 hover:border-blue-300 hover:text-white'
    : 'border-transparent text-slate-600 hover:border-blue-700 hover:text-blue-700';
  const mobilePanelClass = dark
    ? 'border-slate-800 bg-slate-950 text-slate-100'
    : 'border-slate-200 bg-white text-slate-800';

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-colors ${headerClass}`}>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="Go to top">
          <span className="grid size-10 place-items-center rounded-md bg-blue-700 font-display text-base font-extrabold text-white shadow-soft">
            SB
          </span>
          <span className="hidden text-sm font-extrabold sm:block">Sasikanth Balachandran</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`border-b-2 px-3 py-5 text-sm font-bold transition ${navLinkClass}`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDark((value) => !value)}
            className={`grid size-10 place-items-center rounded-md border transition ${
              dark
                ? 'border-slate-700 bg-slate-900 text-yellow-200 hover:border-blue-300 hover:text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700'
            }`}
            aria-label="Toggle dark mode"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href={profile.resumePath}
            download
            className="hidden items-center gap-2 rounded-md bg-blue-700 px-4 py-2 text-sm font-extrabold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-800 sm:flex"
          >
            <Download size={16} />
            Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className={`grid size-10 place-items-center rounded-md border transition lg:hidden ${
              dark ? 'border-slate-700 text-slate-100' : 'border-slate-200 text-slate-700'
            }`}
            aria-label="Toggle navigation"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className={`border-t px-4 py-4 shadow-card lg:hidden ${mobilePanelClass}`}
        >
          <div className="mx-auto grid max-w-7xl gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm font-bold hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-blue-400/10 dark:hover:text-blue-200"
              >
                {item.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </header>
  );
}
