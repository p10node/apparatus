# Testing

Three checks, from the cheapest to the most complete. CI runs all three, in this order, and deploys only when
they pass.

| Command                | Needs                    | Checks                                                        |
| ---------------------- | ------------------------ | ------------------------------------------------------------- |
| `bun run check`        | nothing                  | types, then the unit tests on the real data                   |
| `bun run build`        | nothing                  | every page renders, matches a route and has a Markdown version |
| `bun run test:browser` | a build, and a browser   | the built site, in Chrome, under the headers of the deployment |

## Unit tests

`bun run test` runs the tests in `tests/unit/` on the real data, without a browser. `bun run check` runs the
type-check first.

**Structure** ([tests/unit/integrity.test.ts](../tests/unit/integrity.test.ts))

- every item has a valid id, group and fields, a drawing, and an anchor for each port inside the drawing;
- a port size is a ground-joint size, never a label;
- the mate table is symmetric, each connection type has its page, and each port kind is used by some item;
- a few typical pairs give the right answer: a 24/29 flask takes a 24/29 cone, the water arm of a condenser
  does not fit a pipette, a round-bottom flask sits in a heating mantle and not on a tripod;
- every setup diagram and every demo diagram is valid: real items, ports mated by kind, size and fit class.

**Text of every language** ([tests/unit/i18n.test.ts](../tests/unit/i18n.test.ts))

- every item has a name, a label for exactly its ports, and its text with the required fields;
- names are unique within a language;
- the text of each setup and connection type matches its diagram: the notes, the roles of the parts, the notes
  of the links;
- a localized diagram has a finite and reasonable view box;
- every language has the same shape as the English edition, and no Vietnamese is left in the others;
- addresses per language: the trailing `/`, the prefix, `?query` and `#hash` kept;
- search ignores accents and works across languages.

A language added to `LOCALES` is tested by these without any change.

**Rendered HTML** ([tests/unit/render.test.tsx](../tests/unit/render.test.tsx))

- pages render on the server in the right language, with links that carry the language prefix and `BASE_PATH`;
- the notes of a diagram are there; the contact address is in the footer; an unknown path gives the not-found
  page;
- the footer links to the source repository and to `llms.txt`, in the language being read and under `BASE_PATH`;
- each kind of page has its title, description and canonical address.

**What search engines read** ([tests/unit/seo.test.ts](../tests/unit/seo.test.ts))

- in each language, every page has its own title, within 65 characters, and a one-line description within 160;
- a page names its canonical address, itself in every language, its sharing image and its Markdown version;
  without `SITE_URL` no tag needs an absolute address; a page that is not found is `noindex`;
- the structured data of every page parses, says what the page is, and names addresses of this site only; a
  setup lists its apparatus as tools and its steps in order; a list page lists every entry;
- the sharing images and the icons named in `index.html` and in the web manifest exist, at their declared size;
  the colour given to the browser toolbar is the background of the page.

**The Markdown files** ([tests/unit/llms.test.ts](../tests/unit/llms.test.ts))

- `llms.txt` has the form <https://llmstxt.org> asks for, and links once to the Markdown version of every page;
- every page has a Markdown version with its title, the address of the page and its credit; an item has every
  section of its text and everything that fits each port; a setup has one table row per connection;
- `llms-full.txt` holds every item, connection type and setup and the safety page, and links to the pages;
- no link in any of these files leads to an address that does not exist.

## The build

`bun run build` is a check too: it stops with an error if a page throws while rendering, matches no route or
has no Markdown version, or if a font it preloads is not in the stylesheet.

## Browser tests

`bun run test:browser` runs the tests in `tests/browser/` after `bun run build`. It opens the built site in
Chrome, through a server ([tests/browser/site.ts](../tests/browser/site.ts)) that sends the headers of
`dist/_headers`, rule by rule with their placeholders, and applies the rules of `dist/_redirects`, the way
Cloudflare Pages does. So the tests run under the Content-Security-Policy of the real site.

- Each kind of page, in each language: no error and no warning in the console (the policy blocks nothing, and
  React takes the prerendered HTML without a mismatch), the right `lang`, one `h1`, no horizontal overflow.
- The inline script runs under the policy: a dark-theme machine gets a dark page, the choice is remembered, and
  the bare home page goes to the chosen language.
- A link navigates without a reload, and switching language loads the prose of the new language.
- `<head>` follows the page: on arrival the browser leaves the tags the server sent; after a navigation without
  a reload, or a change of language, they are those the server sends for the new address. An unknown address is
  `noindex` in the browser too.
- Every preloaded font is used (a browser warns, a few seconds after the page has loaded, about one that is not).
- `llms.txt` and `llms-full.txt` are served as text with `noindex`, and every link of `llms.txt` leads to a file
  of the build; the Markdown version of a page is served as Markdown with a `Link` header naming the page.
- The icons, the web manifest and the sharing image named in `<head>` are there.
- An unknown address answers with a real 404; a missing trailing `/` and a redundant `/en` prefix are redirected
  to the canonical address; `sitemap.xml` and `robots.txt` are there.

The browser is, in order: `CHROME_PATH` if it is set, the Chrome installed on the machine, then the Chromium
that Playwright downloads (`bunx playwright-core install chromium`).

This suite needs a build made with `BASE_PATH=/`.
