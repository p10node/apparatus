import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/ibm-plex-serif/500.css';
import '@fontsource/ibm-plex-serif/600.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/600.css';
import './styles/base.css';
import './styles/glyph.css';
import './styles/app.css';
import { App } from './App.tsx';
import { loadProse } from './content/index.ts';
import { splitLocale, withSlash } from './i18n/locales.ts';

/** The base path of the deployment, always with a / at both ends (Vite takes it from BASE_PATH in .env). */
const base = import.meta.env.BASE_URL;

// The URL of every page ends in / (matching the prerendered file <path>/index.html). A missing one is added, without a reload.
if (!location.pathname.endsWith('/') && !/\.[a-z0-9]+$/i.test(location.pathname)) {
  history.replaceState(history.state, '', `${withSlash(location.pathname)}${location.search}${location.hash}`);
}

/** The path inside the app (base path removed), e.g. '/vi/apparatus/beaker/'. */
const route = `/${location.pathname.slice(base.length)}`;

// Start loading the prose of the language being opened, in parallel with the interface code.
void loadProse(splitLocale(route).locale).catch(() => {});

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App basename={base} />
  </StrictMode>
);

// When the prerendered HTML is this very page, hydrate it (keeping what is already painted); otherwise (dev server,
// 404 page, a server answering index.html for every path) render from scratch.
if (root.dataset.route === route && root.firstElementChild) hydrateRoot(root, app);
else {
  root.replaceChildren();
  createRoot(root).render(app);
}
