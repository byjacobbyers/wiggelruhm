# Finishing work: QA and simplicity

Do this before saying a piece of work is done. Act as the developer reviewing it, not as its
author. The aim is a site that works and a codebase with nothing in it that is not needed.

## 1. It works

- `pnpm lint && pnpm test && pnpm build` all pass. Never skip, disable or loosen a test to
  get there.
- `pnpm typegen` was run if a schema or query changed, and its output is committed.
- Look at the result in a browser, not only at the code: each changed section at
  `/design/sections`, and at least the home page, one ordinary page and one event.
- Check at phone (390px), tablet (768px) and desktop (1280px) widths.
- Check each changed section on all three backgrounds (transparent, primary, secondary), on
  a primary and a secondary page surface, and with optional content left empty.
- Text is readable against its background everywhere, links and buttons show focus when
  reached by keyboard, and images have alt text.
- A page's `.md` twin and `/llms.txt` still read correctly if sections changed.
- Print view still works for pages that show the print button.

## 2. Nothing extra

Read the whole diff and remove:

- New dependencies that a few lines of existing code could replace. Adding a package needs a
  reason stated to the person.
- Colours, fonts, sizes or spacing written directly into components instead of tokens.
- A new block that turned out to be a variant of an existing one. Merge it back.
- Options, fields or props nothing uses. Every schema field must change something visible.
- Helpers that duplicate ones in `lib/`, and components that duplicate ones in
  `components/ui/`.
- Styles, variants and tokens the redesign replaced and nothing uses any more.
- One-off CSS for a single page. If only one page needs it, it is content or a section option.
- Dead code, commented-out code, debug logging, stray files, unused images.
- Animation or scripts the mockup did not ask for.

Then compare with `main`: the number of blocks, dependencies and CSS lines should have grown
only where the mockup demanded it. Tell the person what was added and why, in a few lines.

## 3. Ask the person to review the gallery

Whenever sections were added or changed, and again when the site is close to done or done,
end your reply with this reminder and the real staging link:

> Before we call this finished, please look through the design gallery on the staging link:
>
> - `/design` for colours, type, spacing and buttons
> - `/design/sections` for every section. Use the controls above each one to flip through
>   its variations and check that each looks right
> - `/design/components` for the smaller building blocks
>
> If something is wrong on a real page, find the same section in `/design/sections` first.
> It is the quickest place to see what is broken and for me to fix it.

Do not treat the work as finished until they have answered.

## 4. Report honestly

Say what was checked and what was not. List anything in the mockup that was not matched and
why. If a check failed and was left, say so.
