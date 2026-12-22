# Tokens and styling

- **Source of truth** — Edit DTCG JSON under `tokens/`. Run `pnpm tokens:build` (also on
  `predev` / `prebuild`). Do **not** hand-edit `app/(site)/generated/tokens.css`, and do not
  add `:root` blocks to `globals.css`.
- **Use tokens in UI** — Theme utilities (`bg-primary`, `text-muted-foreground`, `text-h2`,
  `text-body`, radius and shadow tokens), never one-off hex, raw `px` or new CSS variables in
  a component.
- **shadcn/ui first** — Build with `components/ui/*`. Check `/design/components` before
  inventing a control. If a primitive is missing, install it with the shadcn CLI
  (`pnpm dlx shadcn@latest add <component>`, using this repo's `components.json`) and reuse
  it. Do not hand-roll a parallel Button, Input or Dialog.
- **Buttons** — Default variant, so the surface controls contrast. Do not hardcode
  `variant="secondary"`.
- **Portable Text / section copy** — Wrap CMS rich text in `.content` so type and spacing
  stay consistent.
- **Review** — `/design` after any token change.

## Re-theming: every place the palette lives

A new look starts in `tokens/`. These repeat parts of it by hand and must be kept in step in
the same change:

| Where | What |
|---|---|
| `app/(site)/globals.css` | `[data-surface='secondary']` palettes, `.surface-palette-*` classes, the type scale in `@theme` |
| `app/shared-theme.css` | primary colour and display type, shared with the Studio |
| `app/(site)/fonts.ts` | fonts loaded through `next/font`, matching `tokens/font.json` |
| `lib/og-palette.ts` | share-image colours |
| `sanity/schemas/documents/page-schema.ts` | editor help text that names the colours |

Do not paste exported CSS (from Squarespace, tweakcn or anywhere else) into `globals.css` or
the generated file. Map the values into `tokens/`.
