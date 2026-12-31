# Testing

Three checks, from the cheapest to the most complete. CI runs all three, in this order, and deploys only when
they pass.

| Command                | Needs                    | Checks                                                        |
| ---------------------- | ------------------------ | ------------------------------------------------------------- |
| `bun run check`        | nothing                  | types, then the unit tests on the real data                   |
| `bun run build`        | nothing                  | every page renders and matches a route                        |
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
- each kind of page has its title, description and canonical address.

## The build

`bun run build` is a check too: the prerender step stops with an error if a page throws while rendering or
matches no route.

## Browser tests

`bun run test:browser` runs the tests in `tests/browser/` after `bun run build`. It opens the built site in
Chrome, through a server ([tests/browser/site.ts](../tests/browser/site.ts)) that sends the headers of
`dist/_headers` and applies the rules of `dist/_redirects`, the way Cloudflare Pages does. So the tests run under
the Content-Security-Policy of the real site.

- Each kind of page, in each language: no error and no warning in the console (the policy blocks nothing, and
  React takes the prerendered HTML without a mismatch), the right `lang`, one `h1`, no horizontal overflow.
- The inline script runs under the policy: a dark-theme machine gets a dark page, the choice is remembered, and
  the bare home page goes to the chosen language.
- A link navigates without a reload, and switching language loads the prose of the new language.
- An unknown address answers with a real 404; a missing trailing `/` and a redundant `/en` prefix are redirected
  to the canonical address; `sitemap.xml` and `robots.txt` are there.

The browser is, in order: `CHROME_PATH` if it is set, the Chrome installed on the machine, then the Chromium
that Playwright downloads (`bunx playwright-core install chromium`).

This suite needs a build made with `BASE_PATH=/`.
