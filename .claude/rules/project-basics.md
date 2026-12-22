# Project basics

## Commands

- pnpm only.
- Before every push: `pnpm lint && pnpm test && pnpm build`. Builds need the env inline:
  `NEXT_PUBLIC_SANITY_PROJECT_ID=iyx4hik2 NEXT_PUBLIC_SANITY_DATASET=production NEXT_PUBLIC_SITE_URL=https://www.wiggelruhm.org`
- After any schema or GROQ query change: `pnpm typegen`, and commit `schema.json` and
  `sanity.types.ts`.
- GitHub through `gh api` (REST) only. Work on a branch, never on `main`
  (see `staging-workflow.md`).

## Where things live

- `tokens/*.json` — design tokens, built into `app/(site)/generated/tokens.css`.
- `app/(site)/globals.css` — Tailwind theme mapping, type scale, surface palettes, `.content`.
- `components/<name>-block/` — one folder per section. `components/sections/index.tsx` maps
  block types to components. `components/ui/` holds shadcn primitives.
- `sanity/schemas/` — `documents/`, `components/` (one schema per section), `objects/`,
  `fields/` (shared section fields). `sanity/queries/` mirrors it.
- `types/` — prop types, one file per component.
- `lib/` — helpers and all tests (vitest only looks here).
- `app/(site)/design/` — the reference gallery: `/design`, `/design/sections`,
  `/design/components`. Not indexed.

## Content model

- Documents: page, event, announcement, navigation (header, footer), site settings.
- Event types: series, workshop, openGym ("Open Gym"), oneOff ("Special Event").
- Retired types (problemBlock, posts, team) stay registered but hidden. Do not revive or
  delete them.
- Pages and events have `showPrintButton` and `showCopyForAiButton` toggles.
- The contact form posts to `/api/contact` (honeypots, required "not a business pitch"
  checkbox, recipients from the Vercel env `CONTACT_FORM_RECIPIENT_EMAIL`).
- A new document type is added only when a smaller route will not do, and Jacob is told.
  See `working-with-the-owner.md` and `new-document-checklist.md`.

## The name

Always "Wiggelruhm". Never "DCJ", "Denver Contact Jam" or "Wiggle Room". The one exception is
SEO: the default meta description keeps "Wiggelruhm (Wiggle Room)" and the organization
JSON-LD keeps `alternateName: "Wiggle Room"`, for misspelled searches.
