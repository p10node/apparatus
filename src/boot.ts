/**
 * Đoạn script nhỏ nhúng thẳng vào <head> (xem plugin trong vite.config.ts), chạy trước khi trang vẽ:
 *   - đặt giao diện sáng / tối ngay, để trang dựng sẵn không chớp nền sáng với người dùng nền tối;
 *   - mở trang chủ trần (/) mà người dùng đã chọn ngôn ngữ khác thì chuyển sang trang chủ ngôn ngữ đó,
 *     trước khi tải bất cứ thứ gì khác.
 * Không import được gì lúc chạy, nên cấu hình được nhúng vào dưới dạng JSON từ chính các hằng số dưới đây.
 */
import { DEFAULT_LOCALE, LOCALES, LOCALE_PREF_KEY } from './i18n/locales.ts';

export const THEME_KEY = 'apparatus-theme';

export function bootScript(base: string): string {
  const cfg = JSON.stringify({ base, def: DEFAULT_LOCALE, locales: LOCALES, lk: LOCALE_PREF_KEY, tk: THEME_KEY });
  // Viết tay, ES5, gọn: chạy trước cả gói JS chính.
  return `(function(c){var d=document.documentElement,s=null,p=null;
try{s=localStorage.getItem(c.tk);p=localStorage.getItem(c.lk)}catch(e){}
var q=new URLSearchParams(location.search).get('theme');
d.dataset.theme=q==='light'||q==='dark'?q:s==='light'||s==='dark'?s:window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
var h=location.pathname;
if((h===c.base||h+'/'===c.base)&&p&&p!==c.def&&c.locales.indexOf(p)>=0)location.replace(c.base+p+'/'+location.search);
})(${cfg});`;
}
