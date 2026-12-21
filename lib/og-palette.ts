/**
 * Share-image surfaces from the Wiggelruhm palette (app/(site)/globals.css
 * and app/shared-theme.css): orange field, teal, or light paper.
 */
export type OgSurface = 'primary' | 'secondary' | 'light'

export function normalizeOgSurface(raw: string | undefined | null): OgSurface {
  if (raw === 'secondary') return 'secondary'
  if (raw === 'light') return 'light'
  // 'primary' and anything unknown (including legacy 'wave') land here.
  return 'primary'
}

export function ogSurfaceColors(surface: OgSurface): { background: string; color: string } {
  if (surface === 'secondary') {
    return { background: '#527575', color: '#ffffff' }
  }
  if (surface === 'light') {
    return { background: '#ffffff', color: '#111827' }
  }
  // primary: the orange field
  return { background: '#d87943', color: '#ffffff' }
}
