# Changelog

All notable changes to this project are listed here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), the versions
[semantic versioning](https://semver.org).

## [Unreleased]

### Added

- Licences: MIT for the code ([LICENSE](LICENSE)), CC BY 4.0 for the text ([LICENSE-CONTENT.md](LICENSE-CONTENT.md)).
- `docs/`: architecture, content guide, translation guide, deployment and testing. `CONTRIBUTING.md`, and an
  issue form for corrections.
- `scripts/shot.sh` takes its browser from `CHROME_PATH`, then looks for Chrome or Chromium on macOS and Linux.
- A test that every port size is a ground-joint size.
- The atlas as Markdown, for language models (<https://llmstxt.org>): `llms.txt`, `llms-full.txt` and a Markdown
  version of every page at its address followed by `index.html.md`, in both languages. Each page links to its
  Markdown version, which names the page as its canonical address.
- Structured data on every page (schema.org): the site and its publisher, breadcrumbs, each item as an article
  about a defined term with its other names, each setup as a how-to with its tools and steps, each list with its
  entries.
- A sharing image per language (`og.png`, `og-vi.png`), `og:locale`, a Twitter card, `favicon.ico`, an Apple
  touch icon, a web manifest, and the colour of the page for the browser toolbar, in both themes.
  `bun run brand` takes the images again.
- The footer links to the source repository, with the licences, and to `llms.txt`.
- The fonts of the first screen are preloaded.

### Changed

- The README, the comments in the source, the error messages, the test names and the CI step names are in
  English. The Vietnamese edition of the site is unchanged.
- Titles say what a page holds ("Burette: uses and how to use it") and fit in 65 characters; descriptions end at
  a sentence and fit in 160. Search engines may show the whole snippet and a large image preview.
- After a navigation without a reload, `<head>` (canonical address, `hreflang`, Open Graph, structured data) is
  that of the page on screen, not of the page first opened.
- The sitemap names `x-default` for every page.

### Fixed

- An item and a connection type of the same name (the optical bench) had the same title.
- The terminals of the electrical apparatus (power supply, battery holder, meters, resistor, switch, bulb,
  capacitor, coil) showed a Vietnamese label as their size, in both languages: "Positive terminal (+) Cực dương (+)".

## [0.1.0] - 2027-01-01

First version.

### Added

- 141 items of apparatus in 16 categories, each with a drawing, uses, steps, variants, substitutes, cautions and
  its connection ports; 10 connection types; 25 example setups whose diagrams are assembled from the declared
  connections between ports; a safety page.
- "Connects to" on every item and a tool that says how two items join, both derived from the ports.
- Two languages, English and Vietnamese, with cross-language search.
- One HTML file per page and per language, written at build time, with its own title, description, canonical
  and `hreflang` links; a sitemap; a real 404 page.
- Continuous integration (type-check, unit tests, browser tests on the built site) and deployment to
  Cloudflare Pages under a strict Content-Security-Policy.
