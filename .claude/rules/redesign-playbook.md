# Redesign playbook

Use this when someone brings a mockup (a Squarespace site, screenshots, a Figma file) and asks
for the site to look like it.

The goal: the site looks and feels like the mockup and is built like the current site. The
mockup decides the look. This repo decides the structure. When the two pull apart, keep the
structure and get as close to the look as the structure allows, then say what differs.

## 1. Read the mockup before writing code

Look at every page of the mockup, at phone and desktop widths. If the Squarespace URL cannot be
opened from here, ask for screenshots of each page instead of guessing. Write down:

- Colours: page background, text, the main brand colour, the second colour, borders, muted
  text, button fill and button text.
- Type: heading font, body font, sizes for each heading level and body, weights, letter
  spacing.
- Shape: corner radius, shadows, spacing rhythm, content width.
- Header, footer and navigation layout.
- Every distinct section, page by page, in order.

## 2. Map every mockup section to this site

Make a table and show it to the person before building. One row per distinct mockup section:

| Mockup section | Closest existing block | Decision | What changes |
| -------------- | ---------------------- | -------- | ------------ |

Take the first decision that works, in this order:

1. Reuse. An existing block already does this once the tokens change. No code beyond tokens.
2. Restyle. The block has the right content and fields but the wrong look. Change the
   component's styling. Every page using that block changes with it, which is the point.
3. Extend. The block is most of the way there (about 70% or more of the content and layout)
   and needs one more option, such as a layout choice or an extra field. Add the option to
   the existing schema and component, with a default that leaves existing content unchanged.
4. New block. Nothing existing gets close. Build one, following
   `new-section-checklist.md`.

Prefer fewer, more flexible blocks to many near-duplicates. Two mockup sections that differ
only in alignment, background, column count or image side are one block with an option. A new
block needs a sentence in the table saying why no existing block could be extended.

The existing blocks: cover, cover video, hero, CTA, text, image, video, gallery, FAQ, split
scroll, columns (cards), form, embed, spacer, divider. See them live at `/design/sections`.

## 3. Build in this order

1. Tokens. Put the mockup's colours, fonts, radius, shadows and spacing into `tokens/*.json`
   and run `pnpm tokens:build`. Most of a redesign happens here. Check `/design` afterwards.
2. The places that repeat the palette outside the tokens. Keep all of them in step:
   - `app/(site)/globals.css`: the `[data-surface='secondary']` palettes, the
     `.surface-palette-*` classes, and the type scale in `@theme`.
   - `app/shared-theme.css`: primary colour and display type, shared with the Studio.
   - `app/(site)/fonts.ts`: the fonts loaded through `next/font`, matching `tokens/font.json`.
   - `lib/og-palette.ts`: share-image colours.
   - `sanity/schemas/documents/page-schema.ts`: the editor help text names the colours.
3. Shared primitives in `components/ui/` (button, card, input) and the `.content` typography.
   Check `/design/components`.
4. Header, footer and navigation, in place. Same components, same Sanity navigation documents.
5. Existing sections, restyled or extended, one at a time. Check each at `/design/sections`.
6. New sections, one at a time.
7. Content in Sanity (see `staging-workflow.md`).

## 4. What a redesign must not change

These are what keep search rankings and keep the site familiar to maintain.

- URLs. Every existing page and event keeps its slug. If one truly has to move, add a
  permanent redirect in `next.config.ts` in the same change and tell Jacob.
- The content model. No new document types, no renamed or removed fields or block types, no
  second page-builder. New needs are met with a new option or a new block.
- One `h1` per page, headings in order. A design that wants big text gets it from a style,
  not from a heading level it has not earned.
- Metadata, Open Graph images, organization JSON-LD, sitemap, robots, the `.md` twins,
  `/llms.txt` and `/llms-full.txt`. They keep working and keep their content.
- Real text stays real text. No headings or copy baked into images. Images keep alt text.
- Section backgrounds stay `transparent | primary | secondary`. A mockup with more surface
  colours is mapped onto these three; a fourth is a decision for Jacob.
- The file layout and naming in `CLAUDE.md`. A new section looks like its neighbours.
- Squarespace itself. Copy the look, not its markup, class names, scripts or image URLs.
  Images are uploaded to Sanity.

## 5. Use Sanity fully

Anything the owner may want to change later belongs in Sanity, not in code: text, images,
links, button labels, which variant a section uses, whether it is shown. Sections reuse the
shared fields (`active`, `anchor`, section padding, background colour, content layout) and the
shared objects (`simpleText`, `normalText`, `cta`, `route`, `defaultImg`). New options get a
clear title, a one-line description written for an editor, and a sensible initial value.

## 6. Finish

Follow `qa-and-simplicity.md`. It ends with asking the person to review the design gallery.
