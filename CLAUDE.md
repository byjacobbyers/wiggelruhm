# Wiggelruhm

Next.js 16 + Sanity site for https://www.wiggelruhm.org. This file and `.claude/rules/` are the
rules for anyone, human or Claude, changing this repo. The rule files are short; read the one
that matches the work before starting it.

| Doing this                                   | Read this                                 |
| -------------------------------------------- | ----------------------------------------- |
| Redesigning the site from a mockup           | `.claude/rules/redesign-playbook.md`      |
| Adding or changing a page-builder section    | `.claude/rules/new-section-checklist.md`  |
| Deciding where to work and how to publish it | `.claude/rules/staging-workflow.md`       |
| Finishing any piece of work                  | `.claude/rules/qa-and-simplicity.md`      |

## The one idea

The structure of this site is fixed; its look is not. A redesign changes tokens, section
styling and, where needed, adds sections. It does not change the content model, the URLs, the
SEO plumbing or the way the code is organised. Someone who knew the site before the redesign
should find everything in the same place afterwards.

## Who you are working with

The person in the conversation may be the site owner rather than a developer. Explain in plain
language, say what you are about to change before changing it, and give them a link to look at
rather than a diff. Do not ask them to run commands; run them yourself. When a request would
break a rule here, say so, explain why in a sentence, and offer the closest thing the rules
allow. Changes to the rules themselves, and anything that reaches `main`, go through Jacob.

## Commands

- pnpm only.
- Before every push: `pnpm lint && pnpm test && pnpm build`. Builds need the env inline:
  `NEXT_PUBLIC_SANITY_PROJECT_ID=iyx4hik2 NEXT_PUBLIC_SANITY_DATASET=production NEXT_PUBLIC_SITE_URL=https://www.wiggelruhm.org`
- After any schema or GROQ query change: `pnpm typegen`, and commit `schema.json` and
  `sanity.types.ts`.
- After any token change: `pnpm tokens:build` (also runs before dev and build).
- Section thumbnails: `pnpm sections:previews` with the dev server running
  (`PW_CHROMIUM_PATH` selects the browser).

## Where things live

- `tokens/*.json`: design tokens (DTCG). Built into `app/(site)/generated/tokens.css`.
- `app/(site)/globals.css`: Tailwind theme mapping, type scale, section surface palettes,
  `.content` typography.
- `components/<name>-block/`: one folder per section. `components/sections/index.tsx` maps
  Sanity block types to components. `components/ui/` holds shared primitives.
- `sanity/schemas/`: `documents/`, `components/` (one schema per section), `objects/`,
  `fields/` (shared section fields). `sanity/queries/` mirrors it.
- `types/`: prop types, one file per component.
- `lib/`: helpers and all tests (vitest only looks here).
- `app/(site)/design/`: the reference gallery, at `/design`, `/design/sections` and
  `/design/components`. Not indexed.

## Content model

- Documents: page, event, announcement, navigation (header, footer), site settings.
- Event types: series, workshop, openGym ("Open Gym"), oneOff ("Special Event").
- Pages and events are built from sections. Retired types (problemBlock, posts, team) stay
  registered but hidden; do not revive or delete them.
- Every page and event has a Markdown twin at its URL + `.md`; `/llms.txt` and
  `/llms-full.txt` are generated. Print and "Copy for AI" buttons are per-document toggles.
- The contact form posts to `/api/contact` (honeypots, required "not a business pitch"
  checkbox, recipients from the Vercel env `CONTACT_FORM_RECIPIENT_EMAIL`).

## Conventions

- The name is always "Wiggelruhm". Never "DCJ", "Denver Contact Jam" or "Wiggle Room". The
  only exception is SEO: the default meta description keeps "Wiggelruhm (Wiggle Room)" and the
  organization JSON-LD keeps `alternateName: "Wiggle Room"`.
- Never hand-edit `app/(site)/generated/tokens.css`. Never add a `:root` block to
  `globals.css`.
- No colours, fonts or sizes hardcoded in components. Use tokens and the Tailwind classes
  mapped to them.
- Sections follow the shell of their peers: `normalizeSectionBackground`,
  `sectionSurfaceAttrs`, `sectionPaddingToClass`. Buttons use the default variant so the
  surface controls contrast.
- `lib/section-registry.test.ts` is the section checklist, enforced. Never skip or loosen it.
- Work on a branch, never on `main`. GitHub through `gh api` (REST) only.
