/**
 * A small script inlined in <head> (see the plugin in vite.config.ts), run before the page paints:
 *   - sets the light / dark theme at once, so that a prerendered page does not flash light for a dark-theme reader;
 *   - on the bare home page (/), when the reader has chosen another language, goes to the home page of that language
 *     before anything else loads.
 * It cannot import anything at run time, so its configuration is embedded as JSON from the constants below.
 */
import { DEFAULT_LOCALE, LOCALES, LOCALE_PREF_KEY } from './i18n/locales.ts';

export const THEME_KEY = 'apparatus-theme';

export function bootScript(base: string): string {
  const cfg = JSON.stringify({ base, def: DEFAULT_LOCALE, locales: LOCALES, lk: LOCALE_PREF_KEY, tk: THEME_KEY });
  // Hand-written, ES5, terse: it runs before the main bundle.
  return `(function(c){var d=document.documentElement,s=null,p=null;
try{s=localStorage.getItem(c.tk);p=localStorage.getItem(c.lk)}catch(e){}
var q=new URLSearchParams(location.search).get('theme');
d.dataset.theme=q==='light'||q==='dark'?q:s==='light'||s==='dark'?s:window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
var h=location.pathname;
if((h===c.base||h+'/'===c.base)&&p&&p!==c.def&&c.locales.indexOf(p)>=0)location.replace(c.base+p+'/'+location.search);
})(${cfg});`;
}
