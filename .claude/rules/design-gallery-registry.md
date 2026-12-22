# Design gallery registry (enforced)

`lib/section-registry.test.ts` fails the test suite until every block `_type` in the Studio
insert menu is registered everywhere it has to be:

| Where | What the test reads |
|---|---|
| `sanity/schemas/index.ts` | the schema is registered |
| `components/sections/index.tsx` | a `blockMap` entry renders it |
| `app/(site)/design/sections/playgrounds.tsx` | a `<SectionChrome id="…" type="…Block">` playground |
| `app/(site)/design/sections/page.tsx` | a `NAV` entry for that playground id |
| `scripts/capture-section-previews.mjs` | `[id, type]` in the snapshot map |
| `public/section-previews/<type>.png` | the captured thumbnail |
| `lib/llms.ts` | a `sectionToMarkdown` case, or a `MARKDOWN_SKIPPED_BLOCKS` entry |

So: add the `_type` to the insert menu, run `pnpm test`, and the failures are the remaining
steps of `new-section-checklist.md`.

Do not skip the test or special-case a type in it. A block without a playground cannot be
reviewed, and the gallery is where problems get found.

## Ask the person to review the gallery

The gallery is the best place to debug a section, so the person must be sent there.

**After adding or changing any section**, say this in your reply, with the real staging link:

> Please open `/design/sections` on the staging link and find the section I changed. Flip
> through every option in the controls above it, at phone width and desktop width, and tell
> me about anything that looks off. It is the quickest place to find and fix problems,
> before they show up on real pages.

**When the site is close to done, and again when it is done**, say this:

> Before we call this finished, please look through the design gallery on the staging link:
>
> - `/design` — colours, type, spacing and buttons
> - `/design/sections` — every section; use the controls above each one to flip through its
>   variations and check they are all there and all look right
> - `/design/components` — the smaller building blocks
>
> If something is wrong on a real page, find the same section in `/design/sections` first.

Do not treat the work as finished until they have answered.
