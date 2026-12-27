import { translations } from './i18n.js';

const root = document.documentElement;
const texts = [...document.querySelectorAll('[data-i18n]')];
const english = new Map(texts.map((node) => [node, node.textContent]));

const remember = (key, value) => { try { localStorage.setItem(key, value); } catch { /* nothing to remember it in */ } };
const recall = (key) => { try { return localStorage.getItem(key); } catch { return null; } };

function speak(language) {
  const words = translations[language];
  for (const node of texts) node.textContent = words[node.dataset.i18n] ?? english.get(node);
  root.lang = language;
  document.title = words.title;
  document.querySelector('.phones').setAttribute('aria-label', words['hero.phones']);
  document.getElementById('theme').setAttribute('aria-label', words.theme);
  for (const shot of document.querySelectorAll('.shot')) shot.setAttribute('aria-label', words.zoom.replace('{name}', shot.dataset.name));
  document.querySelector(`[name="language"][value="${language}"]`).checked = true;
}

const wanted = [new URLSearchParams(location.search).get('lang'), recall('language'), ...navigator.languages.map((l) => l.slice(0, 2))];
speak(wanted.find((language) => Object.hasOwn(translations, language ?? '')) ?? 'en');

document.querySelector('.languages').addEventListener('change', ({ target }) => {
  speak(target.value);
  remember('language', target.value);
});

document.getElementById('theme').addEventListener('click', () => {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  remember('theme', root.dataset.theme);
});

const filter = document.querySelector('.segmented');
filter.hidden = false; // useless without this script
filter.addEventListener('change', ({ target }) => {
  for (const project of document.querySelectorAll('.project')) {
    project.hidden = target.value !== '' && !project.dataset.tags.split(' ').includes(target.value);
  }
});

const viewer = document.getElementById('viewer');
const [large, close] = viewer.children;
for (const shot of document.querySelectorAll('.shot')) {
  shot.addEventListener('click', () => {
    large.src = shot.firstElementChild.src;
    large.alt = shot.dataset.name;
    viewer.showModal();
  });
}
close.addEventListener('click', () => viewer.close());
viewer.addEventListener('click', (event) => event.target === viewer && viewer.close());
