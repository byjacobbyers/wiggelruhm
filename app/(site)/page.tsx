import { sanityFetch } from "@/sanity/lib/live"
import { Metadata } from "next"
import { notFound } from "next/navigation"
import { pageQuery } from "@/sanity/queries/documents/page-query"
import { SiteQuery } from "@/sanity/queries/documents/site-query"
import Page from "@/components/page-single"
import Script from "next/script"
import {
  generateWebPageJsonLd,
  faqJsonLdFromSections,
  generateMetadata as generateSeoMetadata,
  type SeoType,
} from "@/lib/seo"
import type { PageQueryResult, SiteQueryResult } from '@/sanity.types'

export const generateMetadata = async (): Promise<Metadata> => {
  try {
    const { data: globalData } = await sanityFetch({ query: SiteQuery })
    const global = globalData as SiteQueryResult
    const globalSeo = (global?.seo ?? undefined) as SeoType | undefined
    return generateSeoMetadata(undefined, globalSeo, undefined, undefined, {
      url: '/',
      ogDocument: { slug: 'home', type: 'page' },
    })
  } catch {
    return generateSeoMetadata()
  }
}

export default async function Home() {
  try {
    const { data } = await sanityFetch({
      query: pageQuery,
      params: { slug: "home" },
    })
    const page = data as PageQueryResult

    if (!page) return notFound()

    const schemas = []
    const pageSeo = (page.seo ?? undefined) as SeoType | undefined
    schemas.push(generateWebPageJsonLd({
      title: page.title,
      description: pageSeo?.metaDesc,
      url: '/',
      seo: pageSeo,
      _updatedAt: page._updatedAt,
    }))

    const faqSchema = faqJsonLdFromSections(page.sections)
    if (faqSchema) schemas.push(faqSchema)

    return (
      <>
        {schemas.length > 0 && (
          <Script id="home-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />
        )}
        <Page page={page} key={page._id} />
      </>
    )
  } catch {
    return notFound()
  }
}
