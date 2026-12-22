# AI readability: llms.txt and Markdown twins

Every page and event has a Markdown twin: append `.md` to its URL (`/about.md`,
`/events/<slug>.md`; the home page is `/index.md`). `/llms.txt` is the index and
`/llms-full.txt` is every twin in one file. All are built from the same Sanity documents the
pages render. There are no extra fields for this.

- Builders are pure and tested: `lib/portable-text-to-markdown.ts`, `lib/llms.ts`. Fetching
  lives in `lib/llms-server.ts`; routes are `app/llms.txt`, `app/llms-full.txt` and
  `app/md/[type]/[slug]`, reached through the `.md` rewrites in `next.config.ts`.
- A new block with readable copy needs a `case` in `sectionToMarkdown`, or its `_type` in
  `MARKDOWN_SKIPPED_BLOCKS` when it has none (media, spacing).
  `lib/section-registry.test.ts` fails until one of those is true.
- A field added to an existing block that carries copy must be added to that block's `case`.
- A redesign must leave the twins and both llms files working with the same content.
