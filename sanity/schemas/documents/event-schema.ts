import { defineField, defineType } from 'sanity'
import { CalendarIcon } from '@sanity/icons/Calendar'

export default defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  icon: CalendarIcon,
  groups: [
    { title: 'Event Details', name: 'event', default: true },
    { title: 'SEO & Settings', name: 'seo' },
  ],
  fields: [
    defineField({
      title: 'Event Image',
      name: 'image',
      type: 'defaultImage',
      group: 'event',
    }),
    defineField({
      title: 'Title',
      name: 'title',
      type: 'string',
      group: 'event',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      title: 'Slug',
      name: 'slug',
      type: 'slug',
      group: 'event',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      title: 'Event Type',
      name: 'eventType',
      type: 'string',
      group: 'event',
      initialValue: 'series',
      options: {
        list: [
          { title: 'Series', value: 'series' },
          { title: 'Workshop', value: 'workshop' },
          { title: 'Open Gym', value: 'openGym' },
          { title: 'Special Event', value: 'oneOff' },
        ],
        layout: 'radio',
      },
    }),
    defineField({
      title: 'Sold Out',
      name: 'soldOut',
      type: 'boolean',
      group: 'event',
      initialValue: false,
    }),
    defineField({ title: 'Location', name: 'location', type: 'string', group: 'event' }),
    defineField({
      title: 'Start Date',
      name: 'startDate',
      type: 'date',
      group: 'event',
      validation: (Rule) => Rule.required(),
    }),
    defineField({ title: 'End Date', name: 'endDate', type: 'date', group: 'event' }),
    defineField({
      title: 'Day & Time',
      name: 'timeString',
      type: 'string',
      group: 'event',
      initialValue: '6:30pm - 8:30pm',
    }),
    defineField({
      title: 'Show "Print document" button',
      name: 'showPrintButton',
      type: 'boolean',
      group: 'event',
      initialValue: false,
      description:
        'Adds a Print document button at the top of the event page. Printing uses a clean light layout.',
    }),
    defineField({
      title: 'Show "Copy for AI" button',
      name: 'showCopyForAiButton',
      type: 'boolean',
      group: 'event',
      initialValue: false,
      description:
        'Adds a Copy for AI button next to Print document. It copies this event page as clean Markdown.',
    }),
    defineField({
      name: 'sections',
      type: 'sections',
      group: 'event',
      title: 'Page sections',
    }),
    defineField({
      title: 'SEO / Share Settings',
      name: 'seo',
      type: 'seo',
      group: 'seo',
      options: { collapsible: true, collapsed: false },
    }),
  ],
  preview: {
    select: { title: 'title', startDate: 'startDate' },
    prepare({ title, startDate }) {
      return {
        title,
        subtitle: startDate ? new Date(startDate + 'T12:00:00').toLocaleDateString() : 'No date',
      }
    },
  },
})
