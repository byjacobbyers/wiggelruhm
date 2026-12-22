# New document type (collection) checklist

The block-level version is `new-section-checklist.md`. This is the pipeline for a new
**document** `_type`. Before starting, follow "When they ask for something new" in
`working-with-the-owner.md`, check whether a retired type already covers it, and tell Jacob.

1. **Schema** — `sanity/schemas/documents/*-schema.ts` with icon and preview, only the
   fields that will be used. Register in `sanity/schemas/index.ts`.
2. **Studio structure** — `sanity/structure/*-structure.ts`, added to `structure/index.ts`.
   Otherwise editors cannot find it. Add it to `GLOBAL_NEW_DOCUMENT_TYPES` in
   `sanity.config.ts` if editors should create it from the "+" menu.
3. **Query** — `sanity/queries/documents/*-query.ts`, reusing `sectionsQuery`, `imageQuery`
   and `routeQuery` rather than re-projecting.
4. **Types** — `pnpm typegen`, commit `schema.json` and `sanity.types.ts`.
5. **Route** — under `app/(site)/`, with metadata from `lib/seo.ts` like pages and events.
6. **Revalidation** — a `case` in `app/api/revalidate/path/route.ts`. Without it, published
   changes never reach the page.
7. **Sitemap** — `sanity/queries/documents/sitemap-queries.ts` and `app/sitemap.ts`.
8. **AI readability** — the `.md` rewrite in `next.config.ts`, `app/md/[type]/[slug]`, and
   the llms query, see `ai-readability.md`.
9. **Presentation** — a `resolve.locations` entry in `sanity.config.ts`.

Schema changes are additive only while staging shares the live dataset
(`staging-workflow.md`).
