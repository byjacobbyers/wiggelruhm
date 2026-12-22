import { afterEach, describe, expect, it, vi } from 'vitest'

import { getPublicSiteUrl } from './site-url'

afterEach(() => vi.unstubAllEnvs())

describe('getPublicSiteUrl', () => {
  it('uses the branch URL on a Vercel preview deployment', () => {
    vi.stubEnv('NODE_ENV', 'production')
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://www.wiggelruhm.org')
    vi.stubEnv('NEXT_PUBLIC_VERCEL_ENV', 'preview')
    vi.stubEnv('NEXT_PUBLIC_VERCEL_BRANCH_URL', 'wiggelruhm-git-staging-1.vercel.app')
    expect(getPublicSiteUrl()).toBe('https://wiggelruhm-git-staging-1.vercel.app')
  })

  it('uses the canonical site URL in production', () => {
    vi.stubEnv('NODE_ENV', 'production')
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://www.wiggelruhm.org/')
    vi.stubEnv('NEXT_PUBLIC_VERCEL_ENV', 'production')
    vi.stubEnv('NEXT_PUBLIC_VERCEL_BRANCH_URL', 'wiggelruhm-git-main.vercel.app')
    expect(getPublicSiteUrl()).toBe('https://www.wiggelruhm.org')
  })
})
