export type EventSingleData = {
  title?: string | null
  image?: unknown
  startDate?: string | null
  endDate?: string | null
  location?: string | null
  sections?: unknown[] | null
  timeString?: string | null
  soldOut?: boolean | null
}

export type EventSingleProps = {
  event: EventSingleData | null
}
