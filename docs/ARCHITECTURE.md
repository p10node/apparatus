# Architecture

Apparatus is a static site: Vite, React 19 and TypeScript, built with Bun. There is no server and no database.
The build writes one HTML file per page and per language, and the browser hydrates it.

This document describes the data model, how diagrams are drawn from it, how text is kept apart from structure,
how pages are rendered, what search engines and language models are given, and where everything lives in the
source.

- [The model: three layers](#the-model-three-layers)
- [Ports](#ports)
- [The mate table](#the-mate-table)
- [What is derived](#what-is-derived)
- [The assembly engine](#the-assembly-engine)
- [Drawings](#drawings)
- [Text](#text)
- [Rendering](#rendering)
- [For search engines and language models](#for-search-engines-and-language-models)
- [Addresses](#addresses)
- [Adding a top-level page](#adding-a-top-level-page)
- [Source layout](#source-layout)
- [Limits](#limits)

## The model: three layers

| Layer              | What it is                                                                          | Where                                       |
| ------------------ | ----------------------------------------------------------------------------------- | ------------------------------------------- |
| 1. Apparatus       | the "atom": one item, with its group, its fields and its **ports**                  | `src/data/apparatus/`                       |
| 2. Connection type | the "bond": which kind of port mates with which (called a _family_ in the code)     | `src/data/mates.ts`, `src/data/families.ts` |
| 3. Setup           | the "molecule": several items joined through their ports into one experimental rig  | `src/data/setups/`                          |

The types of all three are in [src/data/types.ts](../src/data/types.ts).

The three layers are **structure only**: ids, ports, connections. They hold no displayed text. Names, port labels,
descriptions and the notes on diagrams live in `src/content/<language>/`, and the text of the interface in
`src/i18n/messages/`. Two things follow from that:

- the structure can be checked by tests without reading any prose ([TESTING.md](TESTING.md));
- a language is added without touching the structure ([TRANSLATION_GUIDE.md](TRANSLATION_GUIDE.md)).

## Ports

A port is a place where an item connects to another one: the ground-glass neck of a flask, the side arm of a
condenser, a terminal, a hook, the zone of a flask that may be clamped. An item declares its ports in the
registry:

```ts
'round-bottom-flask': {
  domains: ['chemistry'],
  category: 'container',
  ports: [p('neck', 'joint-socket', J24), p('base', 'base', { fit: 'round' }), p('grip', 'grip', { fit: 'neck' })],
},
```

Three properties of a port decide what it mates with:

| Property | What it is                                                              | Rule                                                                                      |
| -------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `kind`   | the kind of port: one of the 28 values of `PortKind`                    | the pair of kinds must be in the mate table                                               |
| `size`   | the size of a ground joint, `24/29` or `14/23`                          | when both ports have a size, the sizes must be equal; otherwise a reducing adapter is needed |
| `fit`    | a fit class: `coolant`, `gas`, `test-tube`, `round`, `flat`… (12 values) | when both ports declare a class, the classes must match; a port without a class fits any  |

The fit class tells apart ports of the same kind that are not interchangeable. Without it, the water arm of a
condenser would mate with the suction end of a pipette (both are hose connections), and a round-bottom flask
would stand on a tripod (both are a base on a surface).

A port's `id` is also the name of an anchor in the item's drawing: that is how a connection between two ports
becomes a position on a diagram.

## The mate table

`MATES` in [src/data/mates.ts](../src/data/mates.ts) lists the pairs of port kinds that connect directly, and
the connection type each pair belongs to:

| Connection type | Pairs of port kinds                                                               |
| --------------- | --------------------------------------------------------------------------------- |
| `ground-joint`  | `joint-cone` + `joint-socket`                                                     |
| `hose`          | `hose-barb` + `tubing`, `tube-end` + `tubing`                                     |
| `stopper`       | `stopper` + `neck`, `tube-end` + `bore`, `stem` + `bore`                          |
| `pour`          | `outlet` or `probe` + `mouth`, `neck` or `joint-socket`                           |
| `clamp`         | `boss` + `rod`, `jaw` + `grip`                                                    |
| `support`       | `base` + `surface`, `heat-source` + `heat-target`, `heat-source` + `base`         |
| `electrical`    | `lead` + `terminal`                                                               |
| `optical`       | `rider` + `rail`                                                                  |
| `hanging`       | `hook` + `eye`                                                                    |
| `microscopy`    | `slide` + `stage`                                                                 |

Some connections go through an item in between: two hose barbs are joined by a length of tubing, two terminals
by a wire, a stand rod and a flask by a clamp. `LINK_RULES` in the same file names that intermediate item for
each kind of flexible link (`hose`, `wire`, `clamp`, `ring`, `string`, `ray`) and the port kinds allowed at its
two ends.

`matePorts(a, b)` answers whether two given ports mate. It checks, in order:

1. the fit class;
2. the mate table, for a direct connection, and then the sizes;
3. the flexible links, for a connection through an intermediate item.

It is the single source of truth: every check and every "connects to" suggestion goes through it.

## What is derived

Nothing below is written by hand. Add an item with a suitable port and it shows up everywhere it belongs.

- **"Ports, and what fits them"** on the page of an item, and **"How do these two items connect?"** on the
  Connections page: [src/lib/compat.ts](../src/lib/compat.ts), on top of `matePorts()`.
- **The position of every part in a diagram**: a setup declares "port A of this part goes into port B of that
  part", and the [assembly engine](#the-assembly-engine) works out positions and rotations.
- **"Connections in this setup"** and **"Apparatus to prepare"** on the page of a setup: read from the
  declaration of the diagram, by [src/engine/validate.ts](../src/engine/validate.ts).
- **The list of pages**: the build renders one page per item, per connection type and per setup it finds in the
  data.

## The assembly engine

[src/engine/assemble.ts](../src/engine/assemble.ts) turns the declaration of a diagram into the position and
rotation of every part and the path of every flexible link.

A part is placed in one of two ways:

- **freely**, with `at: [x, y]` (the top-left corner of its drawing) and an optional `rot`;
- **attached**, with `attach: { port, to }`, where `to` is `'partKey.anchorName'`.

A rigid attachment has one rule: **the two anchors coincide and face each other**. Each anchor has a position and
a direction pointing out of the item (0 = right, 90 = down, 180 = left, −90 = up). The part is rotated by

```text
rotation = direction of the target anchor + 180° − direction of its own anchor (+ turn)
```

and then moved so that its anchor lands on the target anchor. `gap` backs it off along the direction of the
target, `slide` shifts it at right angles (a rider along a rail), and `turn` adds a rotation.

Parts are placed in passes: a part waits until the part it attaches to has been placed. What is left when a pass
places nothing is reported as a circular attachment.

Flexible links (`links`) are drawn after the parts: a hose as a smooth curve, a wire with right-angle bends, a
clamp as a boss on the stand rod with an arm to the grip zone, a string, a light ray. One end of a link is a port
or a free point of the diagram.

`validateDiagram()` in [src/engine/validate.ts](../src/engine/validate.ts) rejects a diagram that names an item
missing from the registry, mates two ports of the wrong kinds, sizes or fit classes, or ends a link on a port
its kind does not allow. The unit tests run it on every setup.

The view box of a diagram depends on the length of its notes, so it differs between languages. That is why a
diagram is localized first (`localizeDiagram()` in [src/content/views.ts](../src/content/views.ts)) and
assembled after, once per language.

## Drawings

Each item has a _glyph_ in `src/glyphs/`: its size, a React component that draws it as SVG, and an anchor for
each of its ports.

```tsx
beaker: {
  w: 76,
  h: 90,
  anchors: { mouth: { x: 40, y: 2, dir: -90 }, spout: { x: 3, y: 2, dir: 180 }, base: { x: 40, y: 88, dir: 90 } },
  Draw: ({ level, tone }) => (…),
},
```

- All glyphs share one unit, so that they fit each other exactly: a 24/29 ground joint is 20 wide, a glass tube
  is 6 wide. The conventions are at the top of [src/glyphs/kit.tsx](../src/glyphs/kit.tsx), with the helpers
  that draw a socket, a cone, a hose barb, a liquid, graduations, a flame.
- Strokes and fills come from the classes in [src/styles/glyph.css](../src/styles/glyph.css) (`gl` glass, `mt`
  metal, `rb` rubber…), never from inline colours, so that a drawing works in the light and in the dark theme.
- `props` carry state into a drawing: `level` and `tone` of a liquid, `on`, `variant`.

`/dev/glyphs/` shows every glyph with its anchors, `/dev/setups/` every diagram with its validation errors, and
`/dev/og/` the sharing image of the site. None is prerendered or listed in the sitemap. On a static host they are
reached through `404.html`, which the browser then renders.

## Text

The text of each language is in `src/content/<language>/`, and every language has the same shape. It is split in
two parts ([src/content/index.ts](../src/content/index.ts)):

| Part  | Files                                             | Loaded                                           | Holds                                                                      |
| ----- | ------------------------------------------------- | ------------------------------------------------ | -------------------------------------------------------------------------- |
| Names | `names.ts`                                        | up front, for every language                     | names of the items, aliases, port labels, names of setups and connection types |
| Prose | `prose.ts`, which gathers the other files         | on demand, one chunk per language                | descriptions, uses, steps, cautions, setups, connection types, safety      |

Names of every language are loaded together because they are small and search needs them: typing "condenser"
while reading Vietnamese still finds the item. Prose is a separate chunk per language, so adding a language does
not make the first load heavier for the readers of the others.

The text of the interface is in `src/i18n/messages/`. `en.ts` is the reference: the `Messages` type is derived
from it, so a translation with a missing key or a wrong function signature does not compile.

The text on a diagram (the role of each part, the notes, the notes of the links) is part of the prose. It is
matched to the diagram by the key of the part and by the **order** of the notes and links.

## Rendering

`bun run build` runs `vite build` and then three scripts (the `apparatus:after-build` plugin in
[vite.config.ts](../vite.config.ts)):

1. [scripts/prerender.tsx](../scripts/prerender.tsx) renders every page of every language to HTML:
   `dist/index.html`, `dist/apparatus/beaker/index.html`, `dist/vi/apparatus/beaker/index.html`… 181 pages per
   language at version 0.1.0, plus `404.html`. Each file has the whole content of the page and its own `<head>`
   ([below](#for-search-engines-and-language-models)). The same script writes `sitemap.xml` and `robots.txt`.
2. [scripts/llms.ts](../scripts/llms.ts) writes the atlas as Markdown: `llms.txt`, `llms-full.txt` and the
   Markdown version of every page.
3. [scripts/pages-files.ts](../scripts/pages-files.ts) writes `_headers` and `_redirects` for Cloudflare Pages
   ([DEPLOYMENT.md](DEPLOYMENT.md)).

The list of pages all three work from is `ROUTES` in [src/seo/routes.ts](../src/seo/routes.ts), built from the data.

In the browser, [src/main.tsx](../src/main.tsx) hydrates that HTML instead of rendering the page again. The
route table in [src/App.tsx](../src/App.tsx) is shared by the browser (`BrowserRouter`) and the prerender step
(`StaticRouter`). The build stops with an error if a page throws while rendering or matches no route.

The first render in the browser must give the same HTML as the build. Three rules keep it so:

- **URL parameters** (`?c=…`, `?q=…`) are read through `useUrlParams()` in
  [src/lib/hydrated.ts](../src/lib/hydrated.ts), never from `location`. A prerendered page has no parameters,
  so the hook returns none on the first render and the filters are applied after hydration.
- **The theme and the chosen language** are applied by a small inline script in `<head>`
  ([src/boot.ts](../src/boot.ts)) before the page paints, so nothing flashes.
- **State that only the browser knows** (localStorage, the size of the window…) is read with
  `useSyncExternalStore` and a fixed value on the server side, as in [src/lib/theme.ts](../src/lib/theme.ts).

## For search engines and language models

A page is read by people, by search engines and by language models. Each gets the same facts, from the same
functions, so that they cannot drift apart.

**Title and description.** [src/i18n/meta.ts](../src/i18n/meta.ts) gives every page its title, description and
canonical address. A title says what the page holds ("Burette: uses and how to use it · Apparatus"), is unique
within a language, and fits in 65 characters: each kind of page lists its titles from the most to the least
descriptive, and the first that fits is used. A description is the summary of the entry, cut at the end of a
sentence to fit in 160 characters.

**The rest of `<head>`.** [src/seo/head.ts](../src/seo/head.ts) builds, as data, the tags that depend on the page:
`robots`, the canonical address, `hreflang` for every language and `x-default`, Open Graph with the sharing image
of the language, the link to the Markdown version, and the structured data. The prerender step writes them into
the HTML. The browser builds the same list when the reader moves to another page without a reload and replaces
the old tags (they carry `data-head`), so the address a browser shares is the one of the page on screen. The
address of the deployment reaches the browser through `data-site` on `<html>`.

**Structured data.** [src/seo/structured.ts](../src/seo/structured.ts) describes each page in schema.org terms,
as JSON-LD:

| Page             | Described as                                                                                 |
| ---------------- | -------------------------------------------------------------------------------------------- |
| home             | `WebSite`, and the `Organization` that publishes it                                           |
| a list           | `CollectionPage` with an `ItemList` of every item, setup or connection type                   |
| an item          | `TechArticle` about a `DefinedTerm`: its name, its aliases, its name in the other languages   |
| a setup          | `HowTo`: the apparatus to prepare as tools, the assembly order and the procedure as steps     |
| the safety page  | `Article`                                                                                    |
| all but home     | `BreadcrumbList`                                                                             |

Nothing is said to machines only: all of it is on the page in words. No dates are given, because the site has
no reliable date per page yet, and a wrong date is worse than none.

**Markdown.** [src/llms/markdown.ts](../src/llms/markdown.ts) turns the data and the text of one language into
Markdown, following <https://llmstxt.org>:

- `llms.txt`: what the atlas is, how far to trust it, and a link to every page with one line about it;
- `llms-full.txt`: every item, connection type and setup and the safety page, in one file;
- `<page>/index.html.md`: one page, with the sections of the page under the headings of the site.

The headings are the interface text of the site, and the lists of what fits a port and the connection table of a
setup come from the functions the pages use, so the Markdown cannot say something the page does not. The few
words that exist only in these files are in [src/llms/text.ts](../src/llms/text.ts). In `llms.txt` and in the
page files, links go to the Markdown version of a page; in `llms-full.txt` they go to the page itself, the
address to cite.

**Icons and the sharing image.** The files in `public/` (`og.png`, `og-vi.png`, `favicon.ico`, the PNG icons) are
pictures of the site itself: [scripts/brand.ts](../scripts/brand.ts) takes them from `/dev/og/` and from
`favicon.svg`. Run `bun run build && bun run brand` when the logo, the tagline or the counts change, and commit
the result.

## Addresses

The language is in the address, so a shared link opens in the language of the person who sent it.

| Address                             | Shows                                                         |
| ----------------------------------- | ------------------------------------------------------------- |
| `/`                                 | the home page, in English                                     |
| `/vi/`                              | the home page, in Vietnamese                                  |
| `/apparatus/`, `/vi/apparatus/`     | the catalog, with filters (`?d=` field, `?c=` group, `?q=` name) |
| `/apparatus/beaker/`                | one item                                                      |
| `/connections/`                     | the connection types, and the tool that joins two items (`?a=`, `?b=`) |
| `/connections/ground-joint/`        | the same page, opened at one connection type                  |
| `/setups/`, `/setups/titration/`    | the setups (`?d=` field, `?l=` level), and one setup          |
| `/safety/`                          | laboratory safety                                             |
| `/en/apparatus/beaker/`             | redirects to `/apparatus/beaker/`: each page has one address  |
| `/sitemap.xml`, `/robots.txt`       | for search engines, when `SITE_URL` is set                    |
| `/llms.txt`, `/llms-full.txt`       | the atlas as Markdown, for language models; `/vi/llms.txt` in Vietnamese |
| `/apparatus/beaker/index.html.md`   | the Markdown version of a page: its address followed by `index.html.md` |
| `/dev/glyphs/`, `/dev/setups/`      | review pages for whoever draws or assembles; not prerendered  |
| `/dev/og/`                          | the sharing image as a page (`?lang=vi`); not prerendered     |

- **Addresses end in `/`**, so that each one is a folder holding `index.html` and a static host needs no rewrite
  rule. A missing `/` is added by the host or by the page.
- **The default language has no prefix.** Other languages are under `/<code>/`. The convention is in one file,
  [src/i18n/locales.ts](../src/i18n/locales.ts); page code writes plain paths (`/apparatus/x`) and
  [src/i18n/routing.tsx](../src/i18n/routing.tsx) adds the prefix.
- **The choice made in the EN / VI selector is remembered**, but only used on the bare home page (`/`): the boot
  script goes to `/vi/` before the page shows. A link to a given page always keeps the language of the link, and
  the site never guesses a language from the browser. Switching language keeps the page and its filters.
- A page for one connection type has the same content as the Connections page, so its canonical address points
  there.

## Adding a top-level page

Items, setups and connection types get their pages by themselves. A new kind of page is declared in five places:

1. the route, in [src/App.tsx](../src/App.tsx);
2. its kind, title and description, in [src/i18n/meta.ts](../src/i18n/meta.ts);
3. the list `ROUTES` in [src/seo/routes.ts](../src/seo/routes.ts);
4. what it is in schema.org terms, in [src/seo/structured.ts](../src/seo/structured.ts);
5. its Markdown version, in [src/llms/markdown.ts](../src/llms/markdown.ts).

TypeScript asks for 4 and 5 once the kind exists. The build fails if a page in `ROUTES` matches no route or has
no Markdown version.

## Source layout

```text
src/
  data/
    types.ts            types of the three layers
    taxonomy.ts         display order of fields, groups, port kinds, fit classes
    apparatus/          registry of the items: group, fields, ports
    mates.ts            the mate table: the single source of truth
    families.ts         the 10 connection types: their demo diagrams
    setups/             the example setups: their diagrams (chemistry; physics and biology)
    safety.ts           the hazard groups of the safety page: their order, the page each points to
  content/
    types.ts            types of the text sets
    index.ts            NAMES (loaded up front) and loadProse() (per language)
    views.ts            joins structure and text (puts the text on a diagram)
    parity.ts           compares the shape of two translations
    en/, vi/            the text of each language (same shape)
  i18n/
    locales.ts          the languages, the address convention, the remembered choice
    messages/           text of the interface (en.ts is the reference for the types)
    meta.ts             kind, title, description and canonical address of each page
    i18n.ts, context.tsx, routing.tsx   useI18n(), language-aware Link / NavLink
  seo/
    routes.ts           every page of the site, as paths within one language
    head.ts             the tags of <head> that depend on the page, for the prerender step and the browser
    structured.ts       the structured data of each page (schema.org, JSON-LD)
  llms/
    markdown.ts         the atlas as Markdown: llms.txt, llms-full.txt, the Markdown version of a page
    text.ts             the words that exist only in those files, per language
  glyphs/               the SVG drawing of each item, with an anchor for each port
  engine/               assemble.ts (places a diagram), validate.ts (checks it, lists its connections)
  lib/                  search, compatibility, light / dark theme, hydrated.ts
  components/, pages/   the interface
  styles/               base.css (colours), glyph.css (strokes), app.css (layout)
  App.tsx               the route table (shared by the browser and the prerender step)
  main.tsx              start-up: hydrates the prerendered HTML, or renders from scratch
  boot.ts               the inline script in <head>: theme, chosen language
  site.ts               name of the site, repository, publisher, contact address, sharing image
tests/unit/             integrity.test.ts (structure), i18n.test.ts (text), render.test.tsx (rendered HTML),
                        seo.test.ts (titles, <head>, structured data), llms.test.ts (the Markdown files)
tests/browser/          site.ts (serves dist/ like Cloudflare Pages), pages.test.ts (the built site in Chrome)
scripts/
  prerender.tsx         one HTML file per page and language, the sitemap (run by bun run build)
  llms.ts               llms.txt, llms-full.txt, the Markdown version of every page (run by bun run build)
  pages-files.ts        dist/_headers and dist/_redirects for Cloudflare Pages (run by bun run build)
  brand.ts              bun run brand: the sharing images and the icons in public/
  pages-dev.ts          bun run pages: dist/ under the local Pages runtime
  i18n-parity.ts        compares a translated file with its reference while translating
  shot.sh               a screenshot of one page with headless Chrome
.github/workflows/ci.yml    check, build, browser tests, deployment to Cloudflare Pages
.env                    ports, BASE_PATH, SITE_URL
```

The contact address is written in three places: [src/site.ts](../src/site.ts) (the footer of every page), the
[README](../README.md) and [.github/ISSUE_TEMPLATE/config.yml](../.github/ISSUE_TEMPLATE/config.yml). The address
of the repository is in `src/site.ts` too (the footer, `llms.txt`, the structured data), and in `package.json`.

## Limits

- **Compatibility is by kind of port, not by dimension.** The atlas knows that a 24/29 flask takes a 24/29 cone
  and that a test-tube holder only holds test tubes. It does not know whether tubing with an 8 mm bore fits a
  10 mm barb. Going that far means modelling each size of each product.
- **The first load** is about 150 kB (gzip) of code and names, plus about 130 kB of prose for the language being
  read (measured at 0.1.0). The drawings of all 141 items are in the main bundle and are not split by page, which
  is why Vite warns about a chunk over 500 kB. The prerendered HTML arrives first, so a page is readable at once,
  but filters and the language selector work only once the bundle has loaded.
- **The heaviest page** is `/connections/`: about 300 kB of HTML (47 kB gzip), because it holds a thumbnail for
  every pair of ports that mate.
- **Not there yet**: a drag-and-drop assembler, a printable preparation sheet for a setup, size data for each item.
