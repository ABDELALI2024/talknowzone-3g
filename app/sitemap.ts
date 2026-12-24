import type { MetadataRoute } from "next"
import { GUIDES, guideHref } from "@/lib/guides"
import { SITE } from "@/lib/site"

const siteLastModified = new Date(SITE.lastUpdated)

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: `${SITE.url}/`, lastModified: siteLastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE.url}/domain-profile`, lastModified: siteLastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/applications`, lastModified: siteLastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/acquisition`, lastModified: siteLastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/about`, lastModified: siteLastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/guides`, lastModified: siteLastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/faq`, lastModified: siteLastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE.url}/glossary`, lastModified: siteLastModified, changeFrequency: "monthly", priority: 0.5 },
  ]

  const guides: MetadataRoute.Sitemap = GUIDES.map((guide) => ({
    url: `${SITE.url}${guideHref(guide.slug)}`,
    lastModified: new Date(guide.updated),
    changeFrequency: "monthly",
    priority: 0.6,
  }))

  return [...pages, ...guides]
}
