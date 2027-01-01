# Deployment

`bun run build` writes `dist/`, a complete static site. Any static host can serve it. This repository deploys it
to [Cloudflare Pages](https://pages.cloudflare.com) from CI.

- [Configuration](#configuration)
- [What the build produces](#what-the-build-produces)
- [Cloudflare Pages](#cloudflare-pages)
- [Continuous integration and deployment](#continuous-integration-and-deployment)
- [After the first deployment](#after-the-first-deployment)
- [Deploying a fork](#deploying-a-fork)
- [Other static hosts](#other-static-hosts)
- [Serving the build locally](#serving-the-build-locally)

## Configuration

Run and deployment configuration is in one place, [.env](../.env), read by [vite.config.ts](../vite.config.ts).
The file is committed and holds no secret. `.env.local` overrides it on your machine and is ignored by git.

| Variable       | Used for                                                                                          |
| -------------- | ------------------------------------------------------------------------------------------------- |
| `DEV_PORT`     | the port of `bun run dev`                                                                         |
| `PREVIEW_PORT` | the port of `bun run preview`                                                                     |
| `PAGES_PORT`   | the port of `bun run pages`                                                                       |
| `BASE_PATH`    | the base path of the deployment, `/` by default                                                   |
| `SITE_URL`     | the absolute address of the site, for `canonical`, `hreflang`, Open Graph, structured data, the sitemap, `robots.txt` and the links of `llms.txt` |

The ports are random numbers between 20000 and 59999, away from the usual defaults, so that they do not collide
with other projects on the same machine. If a port is taken, Vite stops with an error (`strictPort`) instead of
moving to another one, so the address of the dev server never changes. A missing or invalid port stops the
build with an error too.

## What the build produces

```text
dist/
  index.html, apparatus/beaker/index.html, setups/titration/index.html, …    English
  vi/index.html, vi/apparatus/beaker/index.html, …                           Vietnamese
  404.html
  apparatus/beaker/index.html.md, vi/apparatus/beaker/index.html.md, …       each page as Markdown
  llms.txt, llms-full.txt, vi/llms.txt, vi/llms-full.txt                     the atlas as Markdown, for language models
  assets/                 hashed JS, CSS and fonts
  _headers                security headers, Content-Security-Policy, caching    (read by Cloudflare Pages)
  _redirects              /en/… → the address without a prefix                  (read by Cloudflare Pages)
  sitemap.xml, robots.txt                                                       (when SITE_URL is set)
  favicon.svg, favicon.ico, apple-touch-icon.png, icon-*.png, site.webmanifest  icons                (from public/)
  og.png, og-vi.png       the sharing image of each language                    (from public/)
```

- **One HTML file per page and per language**, written by [scripts/prerender.tsx](../scripts/prerender.tsx) at
  the end of the build. Each file has the whole content of the page, its title, its description and the right
  `lang`, and can be read before any JavaScript runs. React then hydrates that HTML. The list of pages comes from
  the data, so a new item, setup or connection type gets its page by itself.
- **Addresses end in `/`** (`/vi/apparatus/beaker/`), so each one is a folder holding `index.html` and the host
  needs no rewrite rule. A missing `/` is added by the host, or by the page.
- **`404.html`** is the page for an address that does not exist. Most static hosts (Cloudflare Pages, Netlify,
  GitHub Pages…) use this file by themselves.
- **`BASE_PATH`**: to serve the site from a subfolder, such as `https://example.org/apparatus/`, set
  `BASE_PATH=/apparatus/` and build again. Every link, asset and prerendered page follows it.
- **`SITE_URL`**: when it is set, every page gets `canonical`, `hreflang` (en, vi, x-default), `og:url`,
  `og:image` and its structured data, and the build writes `sitemap.xml`, with the links between the language
  editions, and `robots.txt` (only when `BASE_PATH=/`, since a `robots.txt` has an effect only at the root of a
  domain). When it is empty, all of these are left out, because they need an absolute address, and the links in
  the Markdown files start at the base path.
- **The Markdown files**, written by [scripts/llms.ts](../scripts/llms.ts) after the pages, follow
  <https://llmstxt.org>: `llms.txt` is an index, `llms-full.txt` the whole atlas, and `index.html.md` next to each
  `index.html` is that page as Markdown. [ARCHITECTURE.md](ARCHITECTURE.md#for-search-engines-and-language-models)
  says what is in them.
- The pages under `/dev/` are not prerendered and are not in the sitemap. On a static host they go through
  `404.html`, and the browser renders them.

## Cloudflare Pages

Pages serves `dist/` the way it was built, with no configuration: `/apparatus/beaker/` is
`apparatus/beaker/index.html`, an address without its trailing `/` is redirected with a 308, and an unknown
address gets `404.html` with status 404.

[scripts/pages-files.ts](../scripts/pages-files.ts) writes the two files Pages reads, at the end of the build.

**`_headers`**

- A `Content-Security-Policy` that only lets the site load its own files, without `'unsafe-inline'`.
- The usual security headers: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`,
  `Permissions-Policy`.
- A one-year cache for `/assets/*`, whose file names carry a content hash.
- `noindex` for the `*.pages.dev` addresses, which are copies of the main domain.
- For the Markdown version of a page, a `Link` header that names the page as its canonical address
  (`Link: <https://…/apparatus/beaker/>; rel="canonical"`), so that a search engine lists the page and not its
  text file. `_headers` has no pattern for "any depth", so there is one rule per depth, with a placeholder per
  folder. These rules need `SITE_URL`.
- `noindex` for `llms.txt` and `llms-full.txt`: programs ask for them by name, and they are not pages to land on
  from a search.

The one inline script of the site ([src/boot.ts](../src/boot.ts), which sets the theme before the first paint) is
allowed by its sha256. The hash is computed from the pages just rendered, at every build, so changing that script
needs no other change.

**Adding an outside source** (a font, an image, an API, an analytics script…) means adding it to the policy in
`scripts/pages-files.ts`. Otherwise the browser blocks it. `bun run test:browser` catches that before anything
is deployed.

**`_redirects`**

- `/en/…`, the redundant prefix of the default language, goes to the address without a prefix, with a 301.

## Continuous integration and deployment

[.github/workflows/ci.yml](../.github/workflows/ci.yml) runs on every push to `main` and on every pull request:

1. `bun run check`: type-check and unit tests;
2. `bun run build`;
3. `bun run test:browser`, on the build just made.

On `main`, when all three pass, it deploys `dist/`, once the repository has two secrets:

| Secret                  | Value                                                                     |
| ----------------------- | ------------------------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`  | an API token with the permission Account → Cloudflare Pages → Edit        |
| `CLOUDFLARE_ACCOUNT_ID` | the account id (Cloudflare dashboard → Workers & Pages → right-hand side) |

The first deployment creates the Pages project: `apparatus-p10node`, or the name in the repository variable
`CLOUDFLARE_PAGES_PROJECT`. After it, add the custom domain once: Pages project → Custom domains →
`apparatus.p10node.org`.

Without the secrets the deploy job ends with a warning instead of failing, so a fork can run CI without a
Cloudflare account. Pull requests are never deployed.

## After the first deployment

These are done once, by hand, with the accounts of whoever owns the domain. The build cannot do them.

- **Tell the search engines.** Add the domain to [Google Search Console](https://search.google.com/search-console)
  and to [Bing Webmaster Tools](https://www.bing.com/webmasters), and submit `https://<domain>/sitemap.xml` in
  each. Bing's index also feeds several AI assistants.
- **Check that Cloudflare lets crawlers in.** Two settings of the zone can undo `robots.txt` and `llms.txt`
  without a word in this repository: *AI Crawl Control* (or "Block AI bots"), which answers AI crawlers with a
  403, and the *managed robots.txt*, which puts `Disallow` rules for them in front of the one the build wrote.
  Read `https://<domain>/robots.txt` as it is served: it should be the file in `dist/`, unchanged.
- **Look at a shared link.** Paste an address of the site into a chat or a social network and see that the card
  shows the title, the description and the sharing image. [Google's Rich Results Test](https://search.google.com/test/rich-results)
  reads the structured data of one page.

## Deploying a fork

1. Set `SITE_URL` in `.env` to your own address, or leave it empty. With the value of this repository, your
   pages would declare `apparatus.p10node.org` as their canonical address.
2. Add the two secrets above, and set the repository variable `CLOUDFLARE_PAGES_PROJECT` to a project name of
   your own.
3. Push to `main`, then attach your domain to the Pages project.

Pages serves a site at the root of its domain, so keep `BASE_PATH=/` there.

To move the site to another domain: change `SITE_URL`, build again, and attach the new domain to the Pages
project.

## Other static hosts

Upload `dist/`. Hosts other than Cloudflare Pages ignore `_headers` and `_redirects`; to send the same headers,
copy the content of `dist/_headers` into the configuration of the host.

With nginx:

```nginx
try_files $uri $uri/ =404;
error_page 404 /404.html;
```

## Serving the build locally

| Command           | Serves `dist/` with                                                            |
| ----------------- | ------------------------------------------------------------------------------ |
| `bun run preview` | Vite: no headers, no redirects                                                 |
| `bun run pages`   | Cloudflare's local Pages runtime: `_headers`, `_redirects`, a real 404         |

`bun run pages` downloads Wrangler on its first run and needs no Cloudflare account. Wrangler has to run under
Node.js: on a machine that only has Bun, the server starts but answers every address with a 503 and the message
"Run this using Node.js".
