import { defineField } from 'sanity'

export default defineField({
  title: 'Page sections',
  name: 'sections',
  type: 'array',
  of: [
    { type: 'coverBlock' },
    { type: 'coverVideo' },
    { type: 'heroBlock' },
    { type: 'ctaBlock' },
    { type: 'textBlock' },
    { type: 'imageBlock' },
    { type: 'videoBlock' },
    { type: 'galleryBlock' },
    { type: 'faqBlock' },
    { type: 'splitScrollBlock' },
    { type: 'columnBlock' },
    { type: 'formBlock' },
    { type: 'embedBlock' },
    { type: 'spacerBlock' },
    { type: 'dividerBlock' },
  ],
  options: {
    // Thumbnails captured from /design/sections (pnpm sections:previews).
    insertMenu: {
      views: [
        { name: 'grid', previewImageUrl: (type) => `/section-previews/${type}.png` },
        { name: 'list' },
      ],
    },
  },
})
