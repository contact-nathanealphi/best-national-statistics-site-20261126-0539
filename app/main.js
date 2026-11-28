// AngkaNusa — main: hash router. One page per route; the nav marks the
// active page, and each view wires its own controls after it renders.
import { VIEWS, NAV } from './views.js';
import { META } from './data.js';

const viewEl = document.getElementById('view');
const navEl = document.getElementById('nav');

navEl.innerHTML = NAV.map((n) => `<a href="#${n.path}" data-path="${n.path}">${n.label}</a>`).join('');

function currentPath() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  return VIEWS[hash] ? hash : '/';
}

function render() {
  const path = currentPath();
  const view = VIEWS[path]();
  viewEl.innerHTML = view.html;
  navEl.querySelectorAll('a').forEach((a) => {
    a.classList.toggle('active', a.dataset.path === path);
    if (a.dataset.path === path) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  view.mount();
  document.title = `${META.siteName} — ${NAV.find((n) => n.path === path)?.label ?? 'Beranda'} | Statistik Indonesia`;
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
