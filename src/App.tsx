import { Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout.tsx';
import { I18nProvider } from './i18n/context.tsx';
import { DEFAULT_LOCALE, LOCALES, localePath, type Locale } from './i18n/locales.ts';
import { ApparatusPage } from './pages/ApparatusPage.tsx';
import { Catalog } from './pages/Catalog.tsx';
import { Connections } from './pages/Connections.tsx';
import { DevGlyphs } from './pages/DevGlyphs.tsx';
import { DevOg } from './pages/DevOg.tsx';
import { DevSetups } from './pages/DevSetups.tsx';
import { Home } from './pages/Home.tsx';
import { NotFound } from './pages/NotFound.tsx';
import { Safety } from './pages/Safety.tsx';
import { SetupPage } from './pages/SetupPage.tsx';
import { Setups } from './pages/Setups.tsx';

/** Loading screen while the prose of a language loads (only seen the first time that language is opened). */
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

/** The pages, shared by every language; paths are relative to the root of the language. */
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

/** /en/... is a redundant spelling of the default language: go to the unprefixed path, so that each page has one URL. */
function StripDefault() {
  const { pathname, search, hash } = useLocation();
  return <Navigate to={localePath(DEFAULT_LOCALE, pathname.slice(DEFAULT_LOCALE.length + 1)) + search + hash} replace />;
}

/**
 * The route tree, not tied to a kind of router: the browser wraps it in BrowserRouter (App below),
 * the prerender step wraps it in StaticRouter (scripts/prerender.tsx).
 */
export function AppRoutes() {
  return (
    <Routes>
      {/* Pages for developers (drawing review, the sharing image): no site chrome, not prerendered. */}
      <Route path="/dev/glyphs" element={<DevGlyphs />} />
      <Route
        path="/dev/setups"
        element={
          <Suspense fallback={<Loading />}>
            <DevSetups />
          </Suspense>
        }
      />
      <Route
        path="/dev/og"
        element={
          <Suspense fallback={<Loading />}>
            <DevOg />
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

/** `basename`: the base path of the deployment (BASE_PATH in .env), e.g. '/' or '/apparatus/'. */
export function App({ basename }: { basename: string }) {
  return (
    <BrowserRouter basename={basename}>
      <AppRoutes />
    </BrowserRouter>
  );
}
