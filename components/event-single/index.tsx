'use client'

import { format } from 'date-fns'
import CopyForAiButton from '@/components/copy-for-ai-button'
import PrintButton from '@/components/print-button'
import Sections from "@/components/sections"

import type { EventSingleProps } from '@/types/components/event-single-type'

const parseSanityDate = (dateStr: string) => {
  const [year, month, day] = dateStr.split('-').map(Number)
  return new Date(year, month - 1, day)
}

const EVENT_TYPE_LABELS: Record<string, string> = {
  series: 'Series',
  workshop: 'Workshop',
  openGym: 'Open Gym',
  oneOff: 'Special Event',
}

export default function EventSingle({ event }: EventSingleProps) {
  if (!event) {
    return (
      <article className="flex w-full flex-1 flex-col items-center gap-y-24 pb-12">
        <div className="container text-center">
          <p className="text-lg text-muted-foreground">Event not found</p>
        </div>
      </article>
    )
  }

  const {
    title,
    startDate,
    endDate,
    location,
    sections = [],
    timeString,
    soldOut,
    eventType,
    showPrintButton,
    showCopyForAiButton,
  } = event
  const typeLabel = eventType ? EVENT_TYPE_LABELS[eventType] : null

  return (
    <article className="flex w-full flex-1 flex-col items-center gap-y-24 pb-12">
      {showPrintButton || showCopyForAiButton ? (
        <div className="container flex w-full justify-end gap-3 px-5 pt-6 -mb-16 print:hidden">
          {showPrintButton ? <PrintButton /> : null}
          {showCopyForAiButton ? <CopyForAiButton /> : null}
        </div>
      ) : null}
      <section className="container flex w-full flex-col items-center px-5 py-24 text-center content">
        {typeLabel ? (
          <p className="mb-3 text-sm font-semibold tracking-wider text-muted-foreground uppercase">
            {typeLabel}
          </p>
        ) : null}
        <h1 className="mb-6 w-full [overflow-wrap:anywhere]">{title || 'Untitled Event'}</h1>
        {soldOut && <span className="text-destructive font-semibold mb-6">Sold Out</span>}
        <div className="flex flex-col gap-2 text-xl text-muted-foreground content">
          {startDate && (
            <p>
              {format(parseSanityDate(startDate), 'EEEE, MMMM d, yyyy')}
              {endDate && ` – ${format(parseSanityDate(endDate), 'EEEE, MMMM d, yyyy')}`}
            </p>
          )}
          {timeString && <p>{timeString}</p>}
          {location && <p>{location}</p>}
        </div>
      </section>
      <Sections body={sections as Array<{ _type?: string }>} />
    </article>
  )
}
