import { Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout.tsx';
import { I18nProvider } from './i18n/context.tsx';
import { DEFAULT_LOCALE, LOCALES, localePath, type Locale } from './i18n/locales.ts';
import { ApparatusPage } from './pages/ApparatusPage.tsx';
import { Catalog } from './pages/Catalog.tsx';
import { Connections } from './pages/Connections.tsx';
import { DevGlyphs } from './pages/DevGlyphs.tsx';
import { DevSetups } from './pages/DevSetups.tsx';
import { Home } from './pages/Home.tsx';
import { NotFound } from './pages/NotFound.tsx';
import { Safety } from './pages/Safety.tsx';
import { SetupPage } from './pages/SetupPage.tsx';
import { Setups } from './pages/Setups.tsx';

/** Màn chờ khi văn bản của một ngôn ngữ đang nạp (chỉ thấy ở lần mở đầu tiên của ngôn ngữ đó). */
function Loading() {
  return <div className="boot" aria-busy="true" />;
}

function LocaleRoot({ locale }: { locale: Locale }) {
  return (
    <Suspense fallback={<Loading />}>
      <I18nProvider locale={locale}>
        <Layout />
      </I18nProvider>
    </Suspense>
  );
}

/** Các trang, dùng chung cho mọi ngôn ngữ; đường dẫn tương đối với gốc của ngôn ngữ. */
function pages() {
  return (
    <>
      <Route index element={<Home />} />
      <Route path="apparatus" element={<Catalog />} />
      <Route path="apparatus/:id" element={<ApparatusPage />} />
      <Route path="connections" element={<Connections />} />
      <Route path="connections/:id" element={<Connections />} />
      <Route path="setups" element={<Setups />} />
      <Route path="setups/:id" element={<SetupPage />} />
      <Route path="safety" element={<Safety />} />
      <Route path="*" element={<NotFound />} />
    </>
  );
}

/** /en/... là cách viết thừa của ngôn ngữ mặc định: chuyển về đường dẫn không tiền tố để mỗi trang chỉ có một URL. */
function StripDefault() {
  const { pathname, search, hash } = useLocation();
  return <Navigate to={localePath(DEFAULT_LOCALE, pathname.slice(DEFAULT_LOCALE.length + 1)) + search + hash} replace />;
}

/**
 * Cây route, không gắn với loại router: trình duyệt bọc bằng BrowserRouter (App bên dưới),
 * bước dựng sẵn HTML bọc bằng StaticRouter (scripts/prerender.tsx).
 */
export function AppRoutes() {
  return (
    <Routes>
      {/* Trang soát hình cho người phát triển: không có khung giao diện, không dựng sẵn. */}
      <Route path="/dev/glyphs" element={<DevGlyphs />} />
      <Route
        path="/dev/setups"
        element={
          <Suspense fallback={<Loading />}>
            <DevSetups />
          </Suspense>
        }
      />
      <Route path={`/${DEFAULT_LOCALE}/*`} element={<StripDefault />} />
      {LOCALES.filter((l) => l !== DEFAULT_LOCALE).map((l) => (
        <Route key={l} path={`/${l}`} element={<LocaleRoot locale={l} />}>
          {pages()}
        </Route>
      ))}
      <Route path="/" element={<LocaleRoot locale={DEFAULT_LOCALE} />}>
        {pages()}
      </Route>
    </Routes>
  );
}

/** `basename`: thư mục gốc khi triển khai (BASE_PATH trong .env), ví dụ '/' hoặc '/apparatus/'. */
export function App({ basename }: { basename: string }) {
  return (
    <BrowserRouter basename={basename}>
      <AppRoutes />
    </BrowserRouter>
  );
}
