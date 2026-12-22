import type { PortableTextBlock } from 'next-sanity'
import type { BaseRouteType } from '@/types/objects/route-type'

/** Minimal portable text block for design fixtures. */
export function pt(
  text: string,
  style: PortableTextBlock['style'] = 'normal',
  key = 'a'
): PortableTextBlock[] {
  return [
    {
      _type: 'block',
      _key: key,
      style,
      markDefs: [],
      children: [
        {
          _type: 'span',
          _key: `${key}-span`,
          text,
          marks: [],
        },
      ],
    } as PortableTextBlock,
  ]
}

export function ptBlocks(
  parts: Array<{ text: string; style?: PortableTextBlock['style'] }>
): PortableTextBlock[] {
  return parts.flatMap((part, i) => pt(part.text, part.style ?? 'normal', `b${i}`))
}

export const fixtureCta = {
  active: true,
  route: {
    _type: 'route',
    title: 'Visit the Wiggle Room',
    linkType: 'external',
    link: 'https://www.wiggelruhm.org',
    blank: true,
  } satisfies BaseRouteType,
}

/**
 * Asset-less Sanity image fixture: SanityImage renders its ImagePlaceholder
 * whenever `asset` is missing, so blocks show wireframe media slots without
 * hitting the Sanity CDN. Do NOT add an `asset` key — urlFor would throw.
 */
export const fixtureImage = { alt: 'Placeholder image' }

/** Public Vimeo clip so video blocks render without a Mux playback ID. */
export const fixtureVimeoUrl = 'https://vimeo.com/76979871'

export const fixtureEmbedHtml = `<iframe title="Embed fixture" srcdoc="<body style='margin:0;display:flex;align-items:center;justify-content:center;min-height:280px;font-family:ui-monospace,monospace;background:#f4f4f5;color:#737373;letter-spacing:0.15em'>EMBED SLOT</body>" style="width:100%;min-height:300px;border:0"></iframe>`




