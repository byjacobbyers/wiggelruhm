'use client'

import {
  normalizeSectionBackground,
  sectionSemanticSurfaceClasses,
  sectionSurfaceAttrs,
} from '@/lib/section-background'
import { cn } from '@/lib/utils'
import type { DividerBlockProps } from '@/types/components/divider-block-type'

export default function DividerBlock({
  active = true,
  size = 'zero',
  backgroundColor,
}: DividerBlockProps) {
  if (!active) return null

  const bg = normalizeSectionBackground(backgroundColor)
  const padding =
    size === 'small' ? 'py-4' : size === 'medium' ? 'py-8' : size === 'large' ? 'py-24' : 'py-0'

  return (
    <div
      data-background-color={bg}
      {...sectionSurfaceAttrs(bg)}
      className={cn('w-full px-5', padding, sectionSemanticSurfaceClasses(bg))}
    >
      <hr className="border-t border-border" />
    </div>
  )
}
