# Prefer existing sections first

Before a new block `_type`, try the existing ones. Check `/design/sections` and
`sanity/schemas/components/page-builder-schema.ts`.

- `coverBlock` / `coverVideo` / `heroBlock` — openers and promos
- `textBlock` / `imageBlock` / `videoBlock` / `galleryBlock` / `columnBlock` — copy and media
- `ctaBlock` / `formBlock` / `faqBlock` — conversion and answers
- `splitScrollBlock` / `embedBlock` / `spacerBlock` / `dividerBlock` — special layouts and spacing

## Take the first that works

1. **Reuse** — an existing block already does it through content, layout or background
   options (or will once the tokens change). No section code.
2. **Restyle** — right content and fields, wrong look. Change the component's styling. Every
   page using the block changes with it, which is the point.
3. **Extend** — the block is about 70% or more of the way there and needs one more option (a
   layout choice, an extra field). Add it to the existing schema and component with a default
   that leaves existing content looking as it did.
4. **New block** — nothing existing gets close. Follow `new-section-checklist.md`.

Two designs that differ only in alignment, background, column count or image side are one
block with an option. Prefer fewer, more flexible blocks to near-duplicates.

## Permission gate (required)

Before creating any of these, **stop and ask**:

- A new page-builder section `_type`
- A new React component outside an existing section
- A new dependency or shadcn primitive
- A refactor or design-system change "to make it fit"

Say what you want to add, which existing blocks you considered and why they fall short, and
what the person gains. Proceed only after a clear yes. In a redesign, the approved mapping
table in `redesign-playbook.md` is that yes.

When the task is content or copy, propose structure using existing blocks and do not change
code unless asked.
