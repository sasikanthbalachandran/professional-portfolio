import './styles.css';

const html = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const preferredTheme = window.matchMedia('(prefers-color-scheme: dark)');

function updateThemeControl() {
  const dark = (html.dataset.theme ?? (preferredTheme.matches ? 'dark' : 'light')) === 'dark';
  themeToggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  return dark;
}

themeToggle.addEventListener('click', () => {
  html.dataset.theme = updateThemeControl() ? 'light' : 'dark';
  try {
    localStorage.setItem('theme', html.dataset.theme);
  } catch {
    // The theme remains available for the current page when storage is disabled.
  }
  updateThemeControl();
});
preferredTheme.addEventListener('change', updateThemeControl);
updateThemeControl();

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById('navigation-links');

function setMenu(open) {
  navigation.classList.toggle('is-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menuToggle.addEventListener('click', () => setMenu(!navigation.classList.contains('is-open')));
navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || !navigation.classList.contains('is-open')) return;

  setMenu(false);
  const destination = document.getElementById(link.dataset.section);
  if (link.getAttribute('href').startsWith('#') && destination) {
    destination.tabIndex = -1;
    destination.focus({ preventScroll: true });
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    setMenu(false);
    menuToggle.focus();
  }
});

const homeLinks = [...navigation.querySelectorAll('a[href^="#"]')];
if (homeLinks.length) {
  const sections = homeLinks.map((link) => document.getElementById(link.dataset.section));
  const header = document.querySelector('.site-header');
  let frame;
  const updateLocation = () => {
    window.cancelAnimationFrame(frame);
    frame = window.requestAnimationFrame(() => {
      const offset = header.offsetHeight + 48;
      const current = sections.findLast((section) => section.getBoundingClientRect().top <= offset) ?? sections[0];
      homeLinks.forEach((link) => {
        if (link.dataset.section === current.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  };
  window.addEventListener('scroll', updateLocation, { passive: true });
  window.addEventListener('resize', updateLocation);
  updateLocation();
}

document.querySelectorAll('[data-open-diagram]').forEach((opener) => {
  const dialog = document.getElementById(opener.dataset.openDiagram);
  const scroll = dialog.querySelector('.diagram-scroll');
  const output = dialog.querySelector('output');
  let zoom = 1;

  function setZoom(value) {
    zoom = Math.max(1, Math.min(2.5, value));
    scroll.style.setProperty('--zoom-width', `${zoom * 100}%`);
    output.value = `${zoom * 100}%`;
    dialog.querySelector('[data-zoom="-0.25"]').disabled = zoom === 1;
    dialog.querySelector('[data-zoom="0.25"]').disabled = zoom === 2.5;
    if (zoom === 1) scroll.scrollTo(0, 0);
  }

  opener.addEventListener('click', () => {
    dialog.showModal();
    setZoom(1);
  });
  dialog.addEventListener('close', () => opener.focus());
  dialog.querySelectorAll('[data-zoom]').forEach((control) => {
    control.addEventListener('click', () => setZoom(control.dataset.zoom === 'reset' ? 1 : zoom + Number(control.dataset.zoom)));
  });
});

html.classList.add('enhanced');
