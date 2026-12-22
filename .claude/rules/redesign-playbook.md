# Redesign playbook

Use this when someone brings a mockup (a Squarespace site, screenshots, a Figma file) and asks
for the site to look like it.

The goal: the site looks and feels like the mockup and is built like the current site. The
mockup decides the look. This repo decides the structure. When the two pull apart, keep the
structure, get as close to the look as it allows, and say what differs.

## 1. Read the mockup before writing code

When given the Squarespace address, scrape it yourself. Do not start by asking for
screenshots.

- Find every page: the navigation, footer links and `/sitemap.xml`.
- Fetch each page's HTML and the stylesheets it loads. Squarespace keeps the site's colours,
  fonts and spacing in CSS variables and site-wide styles; read them from there.
- Open each page in the browser (Playwright is installed) at 390px and 1280px wide. Take
  full-page screenshots, and read the *computed* styles of the real elements: body text,
  each heading level, links, buttons, header, footer, section backgrounds, content width,
  corner radius, shadows. Computed values beat guesses from a screenshot.
- Look at hover and open states too: menus, buttons, accordions, the mobile menu.
- Use what you scrape to match the look. Do not copy Squarespace markup, class names,
  scripts or image URLs into this repo.

Write down:

- Colours: page background, text, main brand colour, second colour, borders, muted text,
  button fill and button text.
- Type: heading and body fonts, sizes per heading level and body, weights, letter spacing.
  If a font is not on Google Fonts, say so and propose the closest one that is.
- Shape: corner radius, shadows, spacing rhythm, content width.
- Header, footer and navigation layout.
- Every distinct section, page by page, in order.
- Everything the mockup *does*, not only how it looks. The owner may have built things on
  Squarespace that this site has no place for yet, and Jacob may not know about them. Look
  for: a blog or news list, team or teacher profiles, a shop or products, membership or
  pricing tiers, donations, bookings or class sign-ups, newsletter sign-up, forms, galleries
  that behave like collections, testimonials, member-only pages, embedded third-party tools.

If the site cannot be reached, find out why before falling back. A password page: ask the
person for the site password (Squarespace trial sites have one) or to make the site public.
A blocked connection from this environment: say so plainly, then ask for full-page
screenshots of every page at phone and desktop width. Only ask for screenshots for what you
could not get yourself.

## 2. Map every mockup section, and get a yes

Show the person this table before building. One row per distinct mockup section, decided with
the order in `prefer-existing-sections.md`:

| Mockup section | Closest existing block | Reuse / Restyle / Extend / New | What changes |
| -------------- | ---------------------- | ------------------------------ | ------------ |

A "New" row needs a sentence saying why no existing block could be extended. Their approval
of the table is the permission to build it.

Then a second table, for what the mockup does that this site cannot do yet:

| What the mockup has | Smallest way to build it here | What it involves | Who decides |
| ------------------- | ----------------------------- | ---------------- | ----------- |

Size each row with "When they ask for something new" in `working-with-the-owner.md`:
content, a section, a collection, or a tool. Explain each in plain words so the owner
understands what he is choosing, guide him through building all of it, and include the
table in the launch summary. Pricing or membership follows `payments-and-membership.md`.
Nothing the mockup has should be silently dropped: build it, or list it as not built and
say why.

## 3. Build in this order

1. Tokens, then every other place the palette lives (`tokens-and-styling.md`). Most of a
   redesign happens here. Check `/design`.
2. Shared primitives in `components/ui/` and the `.content` typography. Check
   `/design/components`.
3. Header, footer and navigation, in place: same components, same Sanity navigation
   documents.
4. Existing sections, restyled or extended, one at a time. Check each at `/design/sections`.
5. New sections, one at a time (`new-section-checklist.md`).
6. New collections and tools from the second table, smallest first
   (`new-document-checklist.md`, `payments-and-membership.md`).
7. Section choices on real pages, in Sanity (`staging-workflow.md`).

Push after each step so the staging link shows it, and send the gallery reminder from
`design-gallery-registry.md` whenever sections changed.

## 4. What a redesign must not change

These keep search rankings and keep the site familiar to maintain.

- **URLs.** Every page and event keeps its slug. If one truly has to move, add a permanent
  redirect in `next.config.ts` in the same change and list it in the launch summary.
- **The content model that exists.** No renamed or removed fields or block types, no second
  page-builder. New collections the mockup needs are added alongside, following
  `new-document-checklist.md`.
- **Content.** The redesign is about looks. Existing copy, images and page structure in
  Sanity stay as they are unless the person asks for a specific content change.
- **Headings.** One `h1` per page, levels in order. Big text comes from a style, not from a
  heading level it has not earned.
- **SEO and AI plumbing.** Metadata, Open Graph images, organization JSON-LD, sitemap,
  robots, `.md` twins, `/llms.txt`, `/llms-full.txt`.
- **Real text stays real text.** Nothing baked into images. Images keep alt text.
- **Section backgrounds** stay `transparent | primary | secondary`. A mockup with more
  surface colours is mapped onto these three.
- **File layout and naming.** A new section looks like its neighbours.
- **Nothing from Squarespace itself.** Copy the look, not its markup, class names, scripts or
  image URLs. Images go into Sanity.

## 5. Finish

`qa-and-simplicity.md`, then the closing gallery review in `design-gallery-registry.md`.
