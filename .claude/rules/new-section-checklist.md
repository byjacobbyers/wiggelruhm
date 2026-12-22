# New section checklist

When you **do** add a page-builder block `_type`, finish the whole pipeline, not just the
React component. For a block `fooBlock`:

1. **Schema** — `sanity/schemas/components/foo-block-schema.ts` with icon, preview and the
   shared fields (see `section-composition.md`). Register in `sanity/schemas/index.ts`.
2. **Insert menu** — add `{ type: 'fooBlock' }` in
   `sanity/schemas/components/page-builder-schema.ts`.
3. **Query** — a `_type == 'fooBlock'` projection in
   `sanity/queries/components/sections-query.ts` for images, videos, links or references.
4. **Types** — `types/components/foo-block-type.ts`.
5. **Frontend** — `components/foo-block/index.tsx` following the shell in
   `section-composition.md`; register in `components/sections/index.tsx`.
6. **Stega guard** — if the block adds a field whose *value* is compared or builds a URL
   (`variant`, `layout`, `size`, `alignment`, `anchor`-like strings), add its name to
   `STEGA_LOGIC_FIELDS` in `sanity/lib/client.ts`, or clean it with `cleanStega` at the
   comparison. Otherwise `variant === 'x'` works in production and fails only in the
   Studio's Presentation preview.
7. **Design playground** — in `app/(site)/design/sections/playgrounds.tsx` (`SectionChrome`
   id + type, a control for every option an editor can choose, fixtures in `fixtures.ts`),
   and a `NAV` entry in `page.tsx`.
8. **Snapshot map** — `[anchorId, 'fooBlock']` in `scripts/capture-section-previews.mjs`.
9. **Capture** — dev server up → `pnpm sections:previews` (`PW_CHROMIUM_PATH` selects the
   browser) → commit `public/section-previews/fooBlock.png`.
10. **Markdown** — see `ai-readability.md`.
11. **Typegen** — `pnpm typegen`, commit `schema.json` and `sanity.types.ts`.
12. Raise the block-count floor in `lib/section-registry.test.ts`.

**Enforced:** see `design-gallery-registry.md`. The thumbnail from step 9 is what editors see
in the Studio's add-section menu, so a block without one shows as a blank tile.

## Changing an existing block

- A new option needs a default that leaves existing content looking as it did.
- Add the option to the block's playground controls; recapture the thumbnail if the default
  look changed. Apply the stega guard (step 6) to new enum fields.
- Never rename or remove a field or block type that content uses. Hide it instead
  (`hidden: true`, or out of the insert menu with the type still registered).
- `pnpm typegen` if the schema or query changed.
