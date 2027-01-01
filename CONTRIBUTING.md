# Contributing

Corrections are the most useful thing you can send: a wrong fact, a caution that is missing or unsafe, a step
that would not work at the bench, two items the atlas joins that do not fit in practice, a sentence that reads
badly in English or Vietnamese. The text was drafted with the help of AI models and has been checked by
sampling, not line by line, so there is work to do.

## The quick way

[Open a correction](https://github.com/p10node/apparatus/issues/new?template=correction.yml) and say what is
wrong, what it should say, and where that can be read. Someone will make the change. Or write to oss@p10node.org.

## Changing the text yourself

All the text is plain TypeScript, one folder per language, of the same shape:

| What                                         | English                                | Vietnamese                             |
| -------------------------------------------- | -------------------------------------- | -------------------------------------- |
| Names, aliases, port labels                  | `src/content/en/names.ts`              | `src/content/vi/names.ts`              |
| Descriptions, uses, steps, cautions          | `src/content/en/apparatus/*.ts`        | `src/content/vi/apparatus/*.ts`        |
| Setups, and the notes on their diagrams      | `src/content/en/setups.ts`             | `src/content/vi/setups.ts`             |
| Connection types                             | `src/content/en/families.ts`           | `src/content/vi/families.ts`           |
| Safety page                                  | `src/content/en/safety.ts`             | `src/content/vi/safety.ts`             |
| Interface                                    | `src/i18n/messages/en.ts`              | `src/i18n/messages/vi.ts`              |

### Rules

- **Change both languages.** A fact corrected in one and not the other is still wrong on half the site. If you
  only write one of the two, say so in the pull request and someone will do the other.
- **Keep the shape.** The two editions have the same keys and arrays of the same length. A caution added in one
  language is added in the other; the tests fail otherwise.
- **Safety first.** A change to a caution, a safety note or the safety page says where it can be read: a
  textbook, a standard, a safety data sheet.
- **Typical values.** Sizes and capacities are typical values, not the specifications of one manufacturer.
- **Plain strings.** No HTML and no Markdown inside the strings.
- **Ids are addresses.** The id of an item or a setup is part of its address (`/apparatus/<id>/`). Do not rename
  one lightly.

[docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md) describes every field, and
[docs/TRANSLATION_GUIDE.md](docs/TRANSLATION_GUIDE.md) how the two languages fit together.

### Then

```sh
bun install
bun run check    # type-check, then the tests on the structure and on the text of every language
bun run dev      # look at it
```

## Adding an item, a setup or a language

- An item of apparatus needs four entries: its ports, its drawing, its names and its text.
  [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md#adding-an-item-of-apparatus) goes through them.
- A setup is a declared diagram and its text:
  [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md#adding-a-setup).
- A language is a folder of text and a file of interface messages:
  [docs/TRANSLATION_GUIDE.md](docs/TRANSLATION_GUIDE.md#adding-a-language).

Open an issue first if you plan to add more than a few items, or a new connection type.

## Changing the code

```sh
bun install
bun run dev
bun run check                      # type-check and unit tests
bun run build && bun run pages     # the built site, served the way Cloudflare Pages will (needs Node.js)
bun run test:browser               # the built site, opened in Chrome
```

- TypeScript is strict and `bun run check` must pass. CI runs it, then the build, then `bun run test:browser`
  on that build ([docs/TESTING.md](docs/TESTING.md)).
- A bug fix comes with a test that fails without it: in `tests/unit/`, or in `tests/browser/` when it takes a
  browser to see it.
- The structure in `src/data/` holds no displayed text. A word a reader sees goes in `src/content/<language>/`
  or `src/i18n/messages/`, in every language.
- The site sends a strict Content-Security-Policy ([scripts/pages-files.ts](scripts/pages-files.ts)): no inline
  style in the HTML, no script, font or image from another host. `bun run pages` serves the build with those
  headers, so a violation shows up in the browser console.
- Every page is rendered to HTML at build time and hydrated in the browser. The first render of a component
  must give the same HTML in both places: see the three rules in
  [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md#rendering).
- A page is also described for search engines and written as Markdown for language models, from the same data
  ([docs/ARCHITECTURE.md](docs/ARCHITECTURE.md#for-search-engines-and-language-models)). A new section of a page
  belongs in [src/llms/markdown.ts](src/llms/markdown.ts) too.
- Ports and addresses are configured in `.env` and nowhere else.
- Comments, commit messages and documentation are in English.

## Licence of contributions

By contributing you agree that your code is under the [MIT licence](LICENSE) and your changes to the text under
[CC BY 4.0](LICENSE-CONTENT.md).
