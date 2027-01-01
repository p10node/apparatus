# Apparatus

[![CI](https://github.com/p10node/apparatus/actions/workflows/ci.yml/badge.svg)](https://github.com/p10node/apparatus/actions/workflows/ci.yml)
[![Code: MIT](https://img.shields.io/badge/code-MIT-262625)](LICENSE)
[![Content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-262625)](LICENSE-CONTENT.md)

An atlas of scientific apparatus: 141 items of laboratory apparatus for chemistry, physics and biology, what each
one is for, how to use it, and which items connect to which, in English and Vietnamese.

**Open it: <https://apparatus.p10node.org>** · Tiếng Việt: <https://apparatus.p10node.org/vi/>

[![The simple distillation setup: a diagram with numbered parts, next to the key that names each part](docs/setup.png)](https://apparatus.p10node.org/setups/simple-distillation/)

Every item has connection ports: ground-glass joints, hose barbs, stopper bores, terminals, hooks. The atlas knows
which kind of port fits which. From that alone it lists what connects to an item, tells how two items join, and
draws a whole setup from a list of "this port goes into that port".

| In it                                   | Count |
| --------------------------------------- | ----- |
| Items of apparatus, in 16 groups        | 141   |
| Connection types                        | 10    |
| Example setups, each with a diagram     | 25    |
| Languages                               | 2     |

## What you can do with it

- **Look up an item.** The [Liebig condenser](https://apparatus.p10node.org/apparatus/liebig-condenser/), for
  example: a drawing with its ports numbered, what it is used for, how to use it properly, variants, substitutes,
  cautions, typical specifications and what it is often used with.
- **See what fits what.** Each port lists the items that connect to it. On the
  [Connections](https://apparatus.p10node.org/connections/) page, pick any two items and read how they join:
  directly, through a hose, a wire or a clamp, or only with a reducing adapter.
- **Follow a setup.** [25 example setups](https://apparatus.p10node.org/setups/), from simple distillation and
  titration to Ohm's law and the focal length of a lens. Each has a diagram, the principle, the assembly order,
  the procedure, variants, safety notes, common mistakes, the table of its connections and the list of apparatus
  to prepare.
- **Read the safety page first.** [Laboratory safety](https://apparatus.p10node.org/safety/): protective
  equipment, rules by type of hazard, and what to do when something goes wrong.
- **Search in either language.** "condenser" finds the item while you read Vietnamese, and "sinh han" finds it
  while you read English. Accents are optional.
- **Hand it to a language model.** [llms.txt](https://apparatus.p10node.org/llms.txt) lists every page with one
  line about it, [llms-full.txt](https://apparatus.p10node.org/llms-full.txt) is the whole atlas in one Markdown
  file, and every page has a Markdown version at its address followed by `index.html.md`. The same in Vietnamese
  under `/vi/`.

![The page of the Liebig condenser: its drawing with numbered ports, typical specifications, uses, steps and cautions](docs/apparatus.png)

## How far to trust it

- The text was drafted with the help of AI models and has been checked by sampling, not line by line. It needs
  a review by people who teach or work in a laboratory before it is used as teaching material:
  [correct what is wrong](#correcting-the-content).
- The Vietnamese text is the original. The English text is an AI translation of it. Automated tests check its
  shape and that no Vietnamese is left in it, but no native speaker has read it through.
- The numbers are typical values. They do not replace a manufacturer's specifications.
- Compatibility is known by kind of port, not by dimension. The atlas knows that a 24/29 flask takes a 24/29
  cone and that a test-tube holder only holds test tubes. It does not know whether tubing with an 8 mm bore fits
  a 10 mm barb.
- It is reference material. It does not replace the safety rules of your laboratory, safety data sheets (SDS) or
  supervision by qualified staff.

## Correcting the content

All the text is plain TypeScript, one folder per language, of the same shape:

```text
src/content/vi/apparatus/containers.ts    Vietnamese, the original
src/content/en/apparatus/containers.ts    English, the translation
```

```ts
beaker: {
  summary: 'A cylindrical glass vessel with a flat bottom, a pouring spout on the rim and, usually, rough graduation marks…',
  uses: ['Dissolve a solid in a solvent and stir with a stirring rod.', …],
  howTo: ['Choose a beaker about 1.5 to 2 times larger than the liquid volume so it is easy to stir and does not overflow.', …],
  cautions: ['Beaker markings are accurate only to a few percent, so do not use them to measure quantitative volumes.', …],
},
```

Change the same thing in both languages, run `bun run check`, open a pull request.
[CONTRIBUTING.md](CONTRIBUTING.md) has the rules, and [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md) shows how to
add an item or a setup. No time for that?
[Open a correction](https://github.com/p10node/apparatus/issues/new?template=correction.yml) or write to
oss@p10node.org.

## Run it

Needs [Bun](https://bun.sh) 1.4. CI uses the version in [.bun-version](.bun-version).

```sh
bun install
bun run dev             # the app, on DEV_PORT
bun run check           # type-check and unit tests
bun run build           # the whole site into dist/
bun run pages           # serve dist/ the way Cloudflare Pages will, on PAGES_PORT (needs Node.js)
bun run test:browser    # open the built site in Chrome
```

The ports, the base path and the address of the site are set in one place, [.env](.env). It is committed and
holds no secret; `.env.local` overrides it on your machine.

| Script                 | What it does                                                                         |
| ---------------------- | ------------------------------------------------------------------------------------ |
| `bun run dev`          | Vite dev server                                                                      |
| `bun run build`        | `tsc`, `vite build`, one HTML file per page and language, the Markdown files for language models, `_headers` and `_redirects` |
| `bun run preview`      | serves the built app with Vite (no headers, no redirects)                            |
| `bun run pages`        | serves `dist/` with Cloudflare's local Pages runtime                                 |
| `bun run check`        | `typecheck` and `test` in a row (CI runs it)                                         |
| `bun run typecheck`    | `tsc --noEmit`                                                                       |
| `bun run test`         | unit tests on the real data: structure, the text of every language, rendered HTML    |
| `bun run test:browser` | opens the built site in Chrome (after `bun run build`); `CHROME_PATH` = another browser |
| `bun run brand`        | takes the sharing images and the icons in `public/` again (after `bun run build`)    |

## How it is put together

A static site: Vite, React 19 and TypeScript, built with Bun. There is no server and no database.

| Layer              | What it is                                                               | Where                                       |
| ------------------ | ------------------------------------------------------------------------ | ------------------------------------------- |
| 1. Apparatus       | each item: its group, its fields and its **ports**                       | `src/data/apparatus/`                       |
| 2. Connection type | the mate table: which kind of port fits which                            | `src/data/mates.ts`, `src/data/families.ts` |
| 3. Setup           | items joined through their ports: a diagram, declared and not drawn      | `src/data/setups/`                          |

These three layers are structure and hold no text. Every displayed word lives in `src/content/<language>/` and
`src/i18n/messages/`. Everything else is derived: the "connects to" lists, the tool that joins two items, the
position of every part in a diagram, the table of connections and the list of apparatus of a setup.

## Documentation

| Document                                               | What is in it                                                                                    |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)           | the data model, ports and mating rules, the assembly engine, prerendering, what search engines and language models read, addresses, the source |
| [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md)         | adding or changing an item, its drawing, a setup                                                 |
| [docs/TRANSLATION_GUIDE.md](docs/TRANSLATION_GUIDE.md) | how the two languages work, and how to add a third                                               |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)               | what the build produces, Cloudflare Pages, headers, CI and its secrets, other hosts              |
| [docs/TESTING.md](docs/TESTING.md)                     | the three test suites and what each one catches                                                  |
| [CONTRIBUTING.md](CONTRIBUTING.md)                     | how to send a correction or a change                                                             |
| [CHANGELOG.md](CHANGELOG.md)                           | what changed in each version                                                                     |

## Deploying

`bun run build` writes `dist/`, a complete static site that any static host can serve. This repository deploys it
to [Cloudflare Pages](https://pages.cloudflare.com) from CI, under a strict Content-Security-Policy.
[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) has the details, including how to deploy a fork under its own domain.

## Licence

- Code, including the drawings of the apparatus and the diagram engine: [MIT](LICENSE).
- Text of the site and of the guides, in both languages: [CC BY 4.0](LICENSE-CONTENT.md). Credit "Apparatus, p10node".
- Typefaces (IBM Plex Sans, Serif and Mono): SIL Open Font License.

## Contact

oss@p10node.org
