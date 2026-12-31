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

/** Thư mục gốc khi triển khai, luôn có / ở hai đầu (Vite lấy từ BASE_PATH trong .env). */
const base = import.meta.env.BASE_URL;

// Mọi trang có URL kết thúc bằng / (khớp tệp <đường dẫn>/index.html dựng sẵn). Gõ thiếu thì thêm vào, không tải lại.
if (!location.pathname.endsWith('/') && !/\.[a-z0-9]+$/i.test(location.pathname)) {
  history.replaceState(history.state, '', `${withSlash(location.pathname)}${location.search}${location.hash}`);
}

/** Đường dẫn trong ứng dụng (bỏ thư mục gốc), ví dụ '/vi/apparatus/beaker/'. */
const route = `/${location.pathname.slice(base.length)}`;

// Bắt đầu nạp văn bản của ngôn ngữ đang mở, song song với lúc tải mã giao diện.
void loadProse(splitLocale(route).locale).catch(() => {});

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App basename={base} />
  </StrictMode>
);

// HTML dựng sẵn đúng trang này thì hydrate (giữ nguyên phần đã vẽ); còn lại (máy chủ phát triển,
// trang 404, máy chủ trả index.html cho mọi đường dẫn) thì vẽ từ đầu.
if (root.dataset.route === route && root.firstElementChild) hydrateRoot(root, app);
else {
  root.replaceChildren();
  createRoot(root).render(app);
}
