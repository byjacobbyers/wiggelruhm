# Adding or changing a section

`lib/section-registry.test.ts` fails until every step below is done for every block in the
Studio insert menu. Its failures are the checklist; do not skip or loosen the test.

## Before adding one

Confirm that no existing block can be reused, restyled or extended (the order in
`redesign-playbook.md`, step 2). Copy the nearest existing block as the starting point so the
new one has the same shape.

## A new block `fooBlock` needs

1. Schema: `sanity/schemas/components/foo-block-schema.ts`, with the shared fields (`active`,
   `anchor`, `sectionPaddingField`, `sectionBackgroundColorField`, and
   `sectionContentLayoutField` where it applies), an icon and a preview.
2. Registered in `sanity/schemas/index.ts` and added to the insert menu in
   `sanity/schemas/components/page-builder-schema.ts`.
3. Query: a `_type == 'fooBlock'` projection in `sanity/queries/components/sections-query.ts`
   for any images, videos, links or references.
4. Types: `types/components/foo-block-type.ts`.
5. Component: `components/foo-block/index.tsx`, using the section shell
   (`normalizeSectionBackground`, `sectionSurfaceAttrs`, `sectionSemanticSurfaceClasses`,
   `sectionPaddingToClass`), returning `null` when `active` is false, with
   `id={anchor || 'foo-block-' + componentIndex}`.
6. Block map entry in `components/sections/index.tsx`.
7. Playground in `app/(site)/design/sections/playgrounds.tsx`, with a control for every
   option an editor can choose, and fixtures in `fixtures.ts`.
8. `NAV` entry in `app/(site)/design/sections/page.tsx`.
9. Entry in the `SECTIONS` map in `scripts/capture-section-previews.mjs`.
10. Thumbnail: `pnpm sections:previews` with the dev server running, and commit
    `public/section-previews/fooBlock.png`.
11. Markdown: a `case 'fooBlock'` in `sectionToMarkdown` in `lib/llms.ts`, or an entry in
    `MARKDOWN_SKIPPED_BLOCKS` if the block carries no text.
12. `pnpm typegen`, and commit `schema.json` and `sanity.types.ts`.
13. Raise the block-count floor in `lib/section-registry.test.ts`.

## Changing an existing block

- A new option needs a default that leaves existing content looking as it did.
- Add the option to the block's playground controls, and recapture its thumbnail if the
  default look changed.
- Never rename or remove a field or block type that content already uses. Hide it instead
  (`hidden: true`, or take it out of the insert menu and keep the type registered).
- Run `pnpm typegen` if the schema or query changed.

## Then tell the person to look

After adding or changing any section, say this in your reply, with the real link:

> Please open `/design/sections` on the staging link and find the section I changed. Flip
> through every option in its control strip, on a phone-width and a desktop-width window, and
> tell me about anything that looks off. That page is the fastest place to find and fix
> problems, before they show up on real pages.
