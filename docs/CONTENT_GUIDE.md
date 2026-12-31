# Content guide

How to correct the text, add an item of apparatus, draw it, and add a setup. The model behind it is described in
[ARCHITECTURE.md](ARCHITECTURE.md); the two languages in [TRANSLATION_GUIDE.md](TRANSLATION_GUIDE.md).

- [Where things are](#where-things-are)
- [Correcting text](#correcting-text)
- [Adding an item of apparatus](#adding-an-item-of-apparatus)
- [Adding a setup](#adding-a-setup)
- [Adding a connection type](#adding-a-connection-type)
- [What the checks enforce](#what-the-checks-enforce)

## Where things are

| To change                                                      | Edit                                                       |
| -------------------------------------------------------------- | ---------------------------------------------------------- |
| the name of an item, its aliases, the labels of its ports      | `src/content/<language>/names.ts`                          |
| its description, uses, steps, variants, cautions, specifications | `src/content/<language>/apparatus/*.ts`                  |
| the text of a setup, and the notes on its diagram              | `src/content/<language>/setups.ts`                         |
| the text of a connection type                                  | `src/content/<language>/families.ts`                       |
| the safety page                                                | `src/content/<language>/safety.ts`                         |
| the text of the interface (buttons, headings, group names)     | `src/i18n/messages/<language>.ts`                          |
| the ports of an item, its group, its fields                    | `src/data/apparatus/*.ts`                                  |
| the drawing of an item                                         | `src/glyphs/*.tsx`                                         |
| the diagram of a setup                                         | `src/data/setups/chemistry.ts`, `src/data/setups/physics.ts` |
| which kinds of port fit together                               | `src/data/mates.ts`                                        |

`<language>` is `en` or `vi`. Every change of text is made in both.

## Correcting text

The text of an item is one object, with the same fields in every language:

```ts
beaker: {
  summary: 'A cylindrical glass vessel with a flat bottom, a pouring spout on the rim and, usually, rough graduation marks…',
  uses: ['Dissolve a solid in a solvent and stir with a stirring rod.', …],
  howTo: ['Choose a beaker about 1.5 to 2 times larger than the liquid volume so it is easy to stir and does not overflow.', …],
  variants: [{ name: 'Low-form beaker (Griffin)', note: 'The most common type, short and wide; used for all everyday operations.' }, …],
  alternatives: ['If no beaker is available, use an Erlenmeyer flask to mix and heat…', …],
  cautions: ['Beaker markings are accurate only to a few percent, so do not use them to measure quantitative volumes.', …],
  tips: ['Add boiling chips or stir gently while heating to prevent bumping.', …],
  specs: [{ label: 'Common capacities', value: '25 mL to 2,000 mL' }, …],
  pairsWith: [{ id: 'glass-rod', why: 'Stirs the solution and guides the stream when pouring…' }, …],
},
```

| Field          | What it is                                                         | Required                |
| -------------- | ------------------------------------------------------------------ | ----------------------- |
| `summary`      | one or two sentences: what it is and what it is for                | yes, at least 30 characters |
| `uses`         | common uses                                                        | yes, at least 2         |
| `howTo`        | the steps for using it properly                                    | yes, at least 3         |
| `variants`     | types, variants, sizes                                             | no                      |
| `alternatives` | other ways to do the job, and substitutes when the item is missing | no                      |
| `cautions`     | safety cautions and common mistakes                                | yes, at least 2         |
| `tips`         | tips                                                               | no                      |
| `specs`        | typical specifications                                             | no                      |
| `pairsWith`    | what it is often used with, and why                                | no                      |

- The strings are plain text: no HTML and no Markdown.
- `pairsWith[].id` is the id of another item. It is structure, so it is the same in every language.
- The numbers in `specs` are typical values, not the specifications of one manufacturer.
- An array has the same length in every language: a caution added in English is added in Vietnamese too.

Then:

```sh
bun run check    # type-check, then the tests on the text of every language
bun run dev      # look at the page
```

## Adding an item of apparatus

An id is lower case with hyphens (`round-bottom-flask`). It becomes the address of the page
(`/apparatus/round-bottom-flask/`), so do not rename one lightly.

1. **Registry.** Add the item to the file of its group in `src/data/apparatus/`:

   ```ts
   'my-flask': {
     domains: ['chemistry'],
     category: 'container',
     ports: [p('neck', 'joint-socket', J24), p('base', 'base', { fit: 'flat' })],
   },
   ```

   `p(id, kind, extra)` declares a port. `kind` is one of the port kinds in
   [src/data/types.ts](../src/data/types.ts). `extra` is the size of a ground joint (`J24`, `J14`) or
   `{ size, fit }`. A new file of items is also registered in `src/data/apparatus/index.ts`.

2. **Drawing.** Add a glyph with the same id in `src/glyphs/`. Each port needs an anchor of the same name:
   `{ x, y, dir }`, where `dir` is the direction pointing out of the item at that port (0 = right, 90 = down,
   180 = left, −90 = up). Use the stroke classes of `glyph.css` (`gl` glass, `mt` metal, `rb` rubber…) and the
   helpers of [src/glyphs/kit.tsx](../src/glyphs/kit.tsx), so that the drawing matches the others in the light
   and in the dark theme. Keep to the shared unit: a 24/29 ground joint is 20 wide, a glass tube 6 wide.

   See it at `/dev/glyphs/?ids=my-flask`, with its anchors marked.

3. **Names.** In every language, add an entry to `src/content/<language>/names.ts`: the name, the aliases, and a
   label for each port.

   ```ts
   'my-flask': { name: 'My flask', aliases: ['other name'], ports: { neck: 'Ground-glass neck', base: 'Flask base' } },
   ```

4. **Text.** In every language, add the entry described in [Correcting text](#correcting-text) to one of the
   files in `src/content/<language>/apparatus/`.

5. **Check.** `bun run check` reports a missing drawing, a missing anchor, a missing name or port label in one
   language, missing text, and a `pairsWith` that points to an id that does not exist.

Nothing else is needed. The page, its place in the catalog, "what fits each port", the search entry and the
address in the sitemap follow from those four entries.

## Adding a setup

A setup is a `SetupDef` in `src/data/setups/`, a name in `names.ts`, and its text in
`src/content/<language>/setups.ts`, in every language.

The diagram is declared, not drawn. Only the root parts have coordinates; every other part says which of its
ports goes into which port of another part:

```ts
{
  id: 'my-setup',
  domains: ['chemistry'],
  level: 2,                                       // 1 basic, 2 intermediate, 3 advanced
  diagram: {
    bench: 400,                                   // the bench top is at y = 400
    parts: [
      { key: 'stand', apparatus: 'retort-stand', at: [100, 70] },                         // a root part: placed by coordinates
      { key: 'flask', apparatus: 'round-bottom-flask', at: [140, 200] },
      { key: 'cond', apparatus: 'allihn-condenser', attach: { port: 'bottom', to: 'flask.neck' } },   // a port into a port
    ],
    links: [
      { kind: 'clamp', from: 'stand.rod', to: 'flask.grip' },                             // flexible links: clamp, hose, wire, string
      { kind: 'hose', from: 'cond.water-in', to: { at: [60, 380], dir: 180 } },           // an end may be a free point
    ],
    notes: [{ at: [60, 392], align: 'end' }],     // where a note goes; its text is in the content files
  },
  related: ['reflux'],
},
```

| In a part | What it does                                                                                           |
| --------- | ------------------------------------------------------------------------------------------------------ |
| `attach`  | `{ port, to }`, with `gap` (back off along the axis of the port), `slide` (shift sideways, for a rider on a rail) and `turn` (rotate further) |
| `at`, `rot`, `flip` | free placement, rotation in degrees clockwise, mirror image                                  |
| `props`   | state passed to the drawing: `level`, `tone` (colour of the liquid), `on`, `variant`                    |
| `tag`     | moves the number tag of the part                                                                       |
| `silent`  | the part gets no number and is left out of the key                                                     |

The text of a setup, in each language:

```ts
'my-setup': {
  purpose: '…',
  principle: '…',                 // at least 60 characters
  assembly: ['…', '…'],           // the order of assembly, at least 2 steps
  procedure: ['…', '…', '…'],     // at least 3 steps
  variations: [{ name: '…', note: '…' }],
  cautions: ['…', '…'],           // at least 2
  mistakes: ['…'],
  roles: { flask: 'Holds the mixture', cond: 'Condenses the vapour' },   // by the key of the part
  notes: ['Water in'],                                                   // in the order of diagram.notes
  links: { 1: 'Cooling water, in at the lower arm' },                    // by the index in diagram.links
},
```

The text on a diagram is matched by the key of the part and by the **order** of `notes` and `links`. Adding,
removing or reordering a note or a link in a diagram means changing the text in every language; the tests
report a mismatch at once.

The view box of a diagram is computed from the length of its notes, so it differs between languages. Place a
note so that longer text grows towards empty space: `align: 'end'` or `'middle'` when something stands to its
right. Look at the result in both languages at `/dev/setups/?ids=my-setup&lang=en` and `&lang=vi`; the page also
lists the validation errors of the diagram.

The validator rejects a diagram that mates the wrong kinds of port, the wrong joint sizes or the wrong fit
classes, or that uses an item missing from the registry.

## Adding a connection type

This changes the model, not only the content: a new value of `FamilyId` and usually new port kinds in
[src/data/types.ts](../src/data/types.ts), new rows in `MATES`, a demo diagram in `src/data/families.ts`, and
names and text in every language (TypeScript and the tests list what is missing). Open an issue first to
discuss it.

## What the checks enforce

`bun run check` runs these on the real data, in every language ([TESTING.md](TESTING.md)):

- every item has a drawing, and every port an anchor of the same name inside the drawing;
- every item has a name, a label for exactly its ports, and its text with the required fields;
- the names of items are unique within a language;
- every setup and every connection type has a name and its text, and the text matches its diagram;
- every diagram is valid, of a finite and reasonable size, with at least one connection;
- every language has the same shape as the English edition: same keys, arrays of the same length, ids unchanged;
- no Vietnamese is left in the editions of other languages;
- a port size is a ground-joint size, never a label.
