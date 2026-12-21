import CopyForAiButton from '@/components/copy-for-ai-button'
import PrintButton from '@/components/print-button'
import Sections from '@/components/sections'
import { cn } from '@/lib/utils'
import type { PageSingleProps } from '@/types/components/page-single-type'

export default function Page({ page }: PageSingleProps) {
  if (!page) return null
  const { sections, backgroundColor: backgroundColorRaw } = page
  const backgroundColor = backgroundColorRaw ?? 'primary'
  const surfaceProps =
    backgroundColor === 'primary' || backgroundColor === 'secondary'
      ? { 'data-surface': backgroundColor as 'primary' | 'secondary' }
      : {}
  return (
    <div
      className={cn(
        'relative flex w-full min-h-screen flex-col items-center bg-background text-foreground'
      )}
    >
      <main
        data-background-color={backgroundColor}
        {...surfaceProps}
        className="relative z-10 flex w-full flex-1 flex-col items-center bg-background"
      >
        {page.showPrintButton || page.showCopyForAiButton ? (
          <div className="flex w-full justify-center px-5 pt-8 print:hidden">
            <div className="container flex justify-end gap-3">
              {page.showPrintButton ? <PrintButton /> : null}
              {page.showCopyForAiButton ? <CopyForAiButton /> : null}
            </div>
          </div>
        ) : null}
        <Sections body={sections ?? []} />
      </main>
    </div>
  )
}
