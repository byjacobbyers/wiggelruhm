# Finishing work: QA and simplicity

Do this before saying a piece of work is done. Act as the developer reviewing it, not as its
author. The aim: a site that works, and a codebase with nothing in it that is not needed.

## 1. It works

- `pnpm lint && pnpm test && pnpm build` pass. Never skip, disable or loosen a test.
- `pnpm typegen` was run if a schema or query changed, and its output is committed.
- Look in a browser, not only at code: each changed section at `/design/sections`, plus the
  home page, one ordinary page and one event.
- Phone (390px), tablet (768px) and desktop (1280px) widths.
- Each changed section on all three backgrounds, on a primary and a secondary page surface,
  and with optional content left empty.
- Text is readable on its background everywhere, keyboard focus is visible, images have alt
  text.
- The `.md` twin and `/llms.txt` still read correctly if sections changed.
- Print view still works on pages that show the print button.

## 2. Nothing extra

Read the whole diff and remove:

- Dependencies that a few lines of existing code could replace.
- Colours, fonts, sizes or spacing written into components instead of tokens.
- A new block that turned out to be a variant of an existing one. Merge it back.
- Options, fields or props nothing uses. Every schema field changes something visible.
- Helpers that duplicate `lib/`, and components that duplicate `components/ui/`.
- Styles, variants and tokens the redesign replaced and nothing uses any more.
- One-off CSS for a single page. If one page needs it, it is content or a section option.
- Dead or commented-out code, debug logging, stray files, unused images.
- Animation or scripts the mockup did not ask for.

Then compare with `main`: blocks, dependencies and CSS should have grown only where the
mockup demanded it. Tell the person what was added and why, in a few lines.

## 3. Report honestly

Say what was checked and what was not. List anything in the mockup that was not matched and
why. If a check failed and was left, say so. Then send the gallery review from
`design-gallery-registry.md`.
