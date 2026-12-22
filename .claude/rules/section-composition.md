# Section composition

## Shell pattern (match existing blocks)

New and changed sections keep the same outer structure as their peers (`cta-block`,
`text-block`, `hero-block`). Copy the closest existing block rather than inventing a shell.

```tsx
const bg = normalizeSectionBackground(backgroundColor)

<section
  id={anchor || `foo-block-${componentIndex}`}
  data-background-color={bg}
  {...sectionSurfaceAttrs(bg)}
  className={cn(
    'foo-block w-full flex justify-center px-5',
    sectionSemanticSurfaceClasses(bg),
    sectionPaddingToClass(sectionPadding, 'default')
  )}
>
  <div className="container">{/* content */}</div>
</section>
```

- Return `null` when `active` is false.
- **Section** — full width, `px-5`, vertical rhythm from `sectionPaddingToClass`.
- **Container** — `container`, plus `max-w-*` only when a similar block does the same.

## Backgrounds and surfaces

- Section backgrounds are `transparent | primary | secondary`, from
  `lib/section-background.ts`. No one-off background stacks. A fourth surface changes the design system for
  every section: explain that to the owner and get a clear yes first.
- `secondary` remaps the CSS variables through `[data-surface='secondary']`; `primary` pins
  the base palette so a primary section looks the same on any page surface. A section uses
  `bg-background`, `text-foreground` and the default button and lets the surface do the rest.

## Shared fields and objects

- Schema fields: `active`, `anchor`, `sectionPaddingField`, `sectionBackgroundColorField`,
  `sectionContentLayoutField` (flush or card) where it applies.
- Content objects: `simpleText`, `normalText`, `cta`, `route`, `defaultImg`.
- Anything an editor may want to change later is a Sanity field, not code: text, images,
  links, button labels, which variant is used, whether it shows. Each option gets a clear
  title, a one-line description written for an editor, and an initial value.

## Motion

Only what the design asks for, and purposeful. No decorative animation.
