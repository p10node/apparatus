# Translation guide

How the two languages of the site work, how to correct a translation, and how to add a third language.

- [How languages work](#how-languages-work)
- [Where the text is](#where-the-text-is)
- [Correcting a translation](#correcting-a-translation)
- [Text on diagrams](#text-on-diagrams)
- [Adding a language](#adding-a-language)

## How languages work

English is the default. The language is in the address, so a shared link opens in the language of the person
who sent it:

| Address                 | Language                                                  |
| ----------------------- | --------------------------------------------------------- |
| `/apparatus/beaker/`    | English (the default, without a prefix)                   |
| `/vi/apparatus/beaker/` | Vietnamese                                                |
| `/en/apparatus/beaker/` | redirects to `/apparatus/beaker/`: each page has one address |

- The choice made in the EN / VI selector is remembered (localStorage), but **only used on the bare home page**
  (`/`): a script in `<head>` goes to `/vi/` before the page shows. A link to a given page keeps the language of
  the link.
- The site does not guess a language from the browser.
- Switching language keeps the page being read and the filters in its address.
- In Vietnamese, the English name of an item is shown under its Vietnamese name, as the international term
  (`secondary: 'en'` in `LOCALE_INFO`).

The Vietnamese text is the original, and the English text is a translation of it. For the tests it is the other
way round: the English edition is the reference for the **shape**, because English is the default language.

## Where the text is

| Part      | Files                                                                    | Loaded                              |
| --------- | ------------------------------------------------------------------------ | ----------------------------------- |
| Names     | `src/content/<code>/names.ts`                                            | up front, for every language        |
| Prose     | `src/content/<code>/prose.ts`, which gathers `apparatus/*.ts`, `setups.ts`, `families.ts`, `safety.ts` | on demand, one chunk per language |
| Interface | `src/i18n/messages/<code>.ts`                                            | up front, for every language        |

- **Names** hold the name of each item, its aliases, the label of each port, and the names of the setups and of
  the connection types. They are loaded for every language at once because they are small and make
  **cross-language search** possible: "condenser" finds the item while reading Vietnamese, and "sinh han" finds
  it while reading English. Search ignores accents.
- **Prose** holds the descriptions, the uses, the steps, the setups, the connection types and the safety page.
  Only the language being read is downloaded. The selector loads the prose of the new language first and
  switches after, so no loading screen flashes.
- **Interface** text is a typed object. `en.ts` is the reference: the `Messages` type is derived from it, so a
  missing key or a wrong function signature does not compile. A string may contain `*emphasis*`, and counts go
  through functions so that each language handles its own plurals:

  ```ts
  count: (n: number) => n_(n, 'item', 'items'),
  ```

`aliases` is the one key each language is free with: it may be missing and may have any number of entries, since
other names for an item differ between languages.

## Correcting a translation

Edit the string in `src/content/<code>/…` or `src/i18n/messages/<code>.ts`, then:

```sh
bun run check
```

If the correction is about a fact and not about wording, make it in every language.

To compare one file with its counterpart while working on it:

```sh
bun scripts/i18n-parity.ts src/content/en/setups.ts src/content/vi/setups.ts
```

The first file is the reference, the second the translation. The script prints missing or extra keys, arrays of
different length, empty strings and ids that changed. When the translation is not the Vietnamese one, it also
prints the strings that still hold Vietnamese. It exits with 1 if it finds anything.

## Text on diagrams

The words on a diagram (the role of each part, the notes, the notes of the links) are prose too. They are
matched to the diagram by the key of the part and by the **order** of the notes and links, so the lists have the
same length in every language.

The view box of a diagram is computed from the length of its notes, so each language gets its own. After
translating notes, look at the diagrams at `/dev/setups/?lang=<code>`: a note that became much longer may run
into a part, and is then moved in the diagram (`align: 'end'` or `'middle'`, see
[CONTENT_GUIDE.md](CONTENT_GUIDE.md#adding-a-setup)).

## Adding a language

For example French, `fr`:

1. Add `'fr'` to `LOCALES` and to `LOCALE_INFO` in [src/i18n/locales.ts](../src/i18n/locales.ts): the name of
   the language in the language itself, its BCP 47 tag, its Open Graph code (`fr_FR`), and optionally the
   language of the secondary name shown under each item.
2. Copy `src/content/en/` to `src/content/fr/` and translate it. Register it in
   [src/content/index.ts](../src/content/index.ts), in `NAMES` and in `LOADERS`.
3. Add `src/i18n/messages/fr.ts`, of type `Messages`, and register it in
   [src/i18n/messages/index.ts](../src/i18n/messages/index.ts). TypeScript lists the missing keys.
4. Add the few words of the Markdown files for language models to `LLMS_TEXT` in
   [src/llms/text.ts](../src/llms/text.ts). TypeScript asks for the entry.
5. While translating, compare each file with its reference:
   `bun scripts/i18n-parity.ts src/content/en/setups.ts src/content/fr/setups.ts`.
6. Run `bun run check`. The language tests run for `fr` by themselves: every name and port label is there, the
   shape is that of the English edition, the notes match the diagrams, no name is used twice, no Vietnamese is
   left, every title is unique and fits, and the Markdown files are complete.
7. Run `bun run build && bun run brand` and commit `public/og-fr.png`, the sharing image with the French tagline.
   A test fails until it is there.

Nothing else changes. The addresses under `/fr/`, the entry in the selector, the `hreflang` links, the sitemap,
the prerendered pages, `/fr/llms.txt` and the Markdown version of every page all follow from `LOCALES`.

One thing to look at: [scripts/prerender.tsx](../scripts/prerender.tsx) preloads the Vietnamese subset of the
text font on Vietnamese pages. A language written with other letters than basic Latin wants its own subset
there (the fonts come from `@fontsource`, one file per subset).
