/**
 * A small script inlined in <head> (see the plugin in vite.config.ts), run before the page paints:
 *   - sets the light / dark theme at once, so that a prerendered page does not flash light for a dark-theme reader,
 *     and tells the browser the colour of the page for its own toolbar (<meta name="theme-color">);
 *   - on the bare home page (/), when the reader has chosen another language, goes to the home page of that language
 *     before anything else loads.
 * It cannot import anything at run time, so its configuration is embedded as JSON from the constants below.
 */
import { DEFAULT_LOCALE, LOCALES, LOCALE_PREF_KEY } from './i18n/locales.ts';

export const THEME_KEY = 'apparatus-theme';

/** The background of the page in each theme: the value of --paper in src/styles/base.css (a test keeps the two equal). */
export const THEME_COLOR = { light: '#f4f1e8', dark: '#0d131d' } as const;

export function bootScript(base: string): string {
  const cfg = JSON.stringify({ base, def: DEFAULT_LOCALE, locales: LOCALES, lk: LOCALE_PREF_KEY, tk: THEME_KEY, tc: THEME_COLOR });
  // Hand-written, ES5, terse: it runs before the main bundle.
  return `(function(c){var d=document.documentElement,s=null,p=null;
try{s=localStorage.getItem(c.tk);p=localStorage.getItem(c.lk)}catch(e){}
var q=new URLSearchParams(location.search).get('theme');
var t=d.dataset.theme=q==='light'||q==='dark'?q:s==='light'||s==='dark'?s:window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
var m=document.createElement('meta');m.name='theme-color';m.content=c.tc[t];document.head.appendChild(m);
var h=location.pathname;
if((h===c.base||h+'/'===c.base)&&p&&p!==c.def&&c.locales.indexOf(p)>=0)location.replace(c.base+p+'/'+location.search);
})(${cfg});`;
}
