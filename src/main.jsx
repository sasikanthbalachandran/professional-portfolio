import './styles.css';

const html = document.documentElement;
const themeToggles = [...document.querySelectorAll('.theme-toggle')];
const preferredTheme = window.matchMedia('(prefers-color-scheme: dark)');

function updateThemeControl() {
  const dark = (html.dataset.theme ?? (preferredTheme.matches ? 'dark' : 'light')) === 'dark';
  const label = dark ? 'Switch to light theme' : 'Switch to dark theme';
  themeToggles.forEach((btn) => btn.setAttribute('aria-label', label));
  return dark;
}

themeToggles.forEach((btn) => {
  btn.addEventListener('click', () => {
    html.dataset.theme = updateThemeControl() ? 'light' : 'dark';
    try {
      localStorage.setItem('theme', html.dataset.theme);
    } catch {
      // The theme remains available for the current page when storage is disabled.
    }
    updateThemeControl();
  });
});
preferredTheme.addEventListener('change', updateThemeControl);
updateThemeControl();

const menuToggle = document.querySelector('.menu-toggle');
const menuClose = document.querySelector('.menu-close');
const navBackdrop = document.querySelector('.nav-backdrop');
const navigation = document.getElementById('navigation-links');
const sectionLinks = [...navigation.querySelectorAll('.left-nav-links a')];
const mobileHeader = document.querySelector('.mobile-header');
const mobileLayout = window.matchMedia('(max-width: 1023px)');
const outsideMenu = [mobileHeader, document.querySelector('.app-content'), document.querySelector('.skip-link')];

function setMenu(open, restoreFocus = true) {
  navigation.classList.toggle('is-open', open);
  html.classList.toggle('menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  outsideMenu.forEach((element) => { element.inert = open; });
  if (open) {
    navigation.setAttribute('role', 'dialog');
    navigation.setAttribute('aria-modal', 'true');
    navigation.setAttribute('aria-label', 'Portfolio menu');
    menuClose.focus();
  } else {
    ['role', 'aria-modal', 'aria-label'].forEach((name) => navigation.removeAttribute(name));
    if (restoreFocus) menuToggle.focus();
  }
}

menuToggle.addEventListener('click', () => setMenu(true));
menuClose.addEventListener('click', () => setMenu(false));
navBackdrop.addEventListener('click', () => setMenu(false));
mobileLayout.addEventListener('change', ({ matches }) => {
  if (!matches && navigation.classList.contains('is-open')) {
    setMenu(false, false);
    (sectionLinks.find((link) => link.hasAttribute('aria-current')) ?? sectionLinks[0]).focus();
  }
});

navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || !navigation.classList.contains('is-open') ||
    event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  const href = link.getAttribute('href');
  const destination = href.startsWith('#') ? document.getElementById(href.slice(1)) : null;
  setMenu(false, link.hasAttribute('download'));
  if (destination) {
    destination.tabIndex = -1;
    destination.focus({ preventScroll: true });
  }
});
navigation.addEventListener('keydown', (event) => {
  if (!navigation.classList.contains('is-open')) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    setMenu(false);
  }
  if (event.key === 'Tab') {
    const controls = navigation.querySelectorAll('a[href], button');
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

const homeLinks = sectionLinks.filter((link) => link.getAttribute('href').startsWith('#'));
if (homeLinks.length) {
  const sections = homeLinks.map((link) => document.getElementById(link.dataset.section));
  let frame;
  const updateLocation = () => {
    window.cancelAnimationFrame(frame);
    frame = window.requestAnimationFrame(() => {
      const offset = mobileHeader.offsetHeight + 56;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const current = (atBottom ? sections.at(-1) : null)
        ?? sections.findLast((section) => section.getBoundingClientRect().top <= offset)
        ?? sections[0];
      if (!current) return;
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

const filterButtons = [...document.querySelectorAll('[data-project-filter]')];
const projectItems = [...document.querySelectorAll('[data-project-item]')];
if (filterButtons.length && projectItems.length) {
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const domain = button.dataset.projectFilter;
      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      projectItems.forEach((item) => {
        item.hidden = domain !== 'all' && !item.dataset.domain.split(' ').includes(domain);
      });
      const count = projectItems.filter((item) => !item.hidden).length;
      document.querySelector('[data-project-count]').textContent = `${count} ${count === 1 ? 'project' : 'projects'} shown`;
    });
  });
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
