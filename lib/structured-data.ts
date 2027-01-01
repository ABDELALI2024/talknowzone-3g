import { APPLICATIONS, BRAND, HOME_TITLE, SITE } from "./site"
import { HOME_FAQS, type Faq } from "./faq"
import type { Guide } from "./guides"

type JsonObject = Record<string, unknown>

export const absUrl = (path: string) => (path === "/" ? `${SITE.url}/` : `${SITE.url}${path}`)

export const SCHEMA_IDS = {
  website: `${SITE.url}/#website`,
  brand: `${SITE.url}/#brand`,
  domain: `${SITE.url}/#domain`,
  owner: `${SITE.url}/#owner`,
  offer: `${SITE.url}/acquisition#offer`,
  page: (path: string) => `${absUrl(path)}#webpage`,
  fragment: (path: string, fragment: string) => `${absUrl(path)}#${fragment}`,
}

const ref = (id: string): JsonObject => ({ "@id": id })

export function ownerNode(): JsonObject {
  return {
    "@type": "Person",
    "@id": SCHEMA_IDS.owner,
    name: "Talknowzone.com domain owner",
    description: "Owner of the Talknowzone.com domain name and contact for acquisition inquiries.",
    email: SITE.email,
    url: `${SITE.url}/about`,
  }
}

export function brandNode(): JsonObject {
  return {
    "@type": "Brand",
    "@id": SCHEMA_IDS.brand,
    name: SITE.name,
    alternateName: SITE.shortName,
    url: `${SITE.url}/`,
    description: BRAND.brandDescription,
  }
}

export function domainNode(): JsonObject {
  return {
    "@type": "Product",
    "@id": SCHEMA_IDS.domain,
    name: "Talknowzone.com Domain Name",
    alternateName: SITE.shortName,
    description:
      "Talknowzone.com is a three-word, 11-character .com domain name (Talk + Now + Zone) offered for sale as a domain-only digital asset. No active company, software or trademark is included.",
    disambiguatingDescription:
      "A .com domain name offered for acquisition as a domain-only asset. The offering does not include an operating company, software, products, customers, revenue or trademark rights.",
    category: "Domain Names > Technology & Education",
    url: `${SITE.url}/`,
    brand: ref(SCHEMA_IDS.brand),
    additionalProperty: [
      { "@type": "PropertyValue", name: "Top-level domain", value: ".com" },
      { "@type": "PropertyValue", name: "Name structure", value: "talk + now + zone (11 characters before .com)" },
      { "@type": "PropertyValue", name: "Best-fit categories", value: "AI voice tutors, language learning & EdTech, KidsTech & speech practice, live community & voice rooms" },
      { "@type": "PropertyValue", name: "Acquisition contact", value: SITE.email },
    ],
    offers: {
      "@type": "Offer",
      "@id": SCHEMA_IDS.offer,
      url: `${SITE.url}/acquisition`,
      availability: "https://schema.org/InStock",
      businessFunction: "http://purl.org/goodrelations/v1#Sell",
      seller: ref(SCHEMA_IDS.owner),
    },
  }
}

export function websiteNode(): JsonObject {
  return {
    "@type": "WebSite",
    "@id": SCHEMA_IDS.website,
    url: `${SITE.url}/`,
    name: SITE.name,
    alternateName: SITE.shortName,
    description: BRAND.shortDescription,
    inLanguage: SITE.language,
    publisher: ref(SCHEMA_IDS.owner),
  }
}

function baseNodes(): JsonObject[] {
  return [brandNode(), ownerNode(), domainNode(), websiteNode()]
}

export function breadcrumbNode(path: string, items: { name: string; path?: string }[]): JsonObject {
  return {
    "@type": "BreadcrumbList",
    "@id": `${absUrl(path)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.path ? { item: absUrl(item.path) } : {}),
    })),
  }
}

export function questionNodes(faqs: Faq[]): JsonObject[] {
  return faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  }))
}

export function faqPageNode(input: {
  path: string
  id: string
  name: string
  description: string
  faqs: Faq[]
}): JsonObject {
  return {
    "@type": "FAQPage",
    "@id": input.id,
    url: absUrl(input.path),
    name: input.name,
    description: input.description,
    inLanguage: SITE.language,
    isPartOf: ref(SCHEMA_IDS.website),
    mainEntity: questionNodes(input.faqs),
  }
}

export function articleNode(path: string, guide: Guide): JsonObject {
  return {
    "@type": "Article",
    "@id": `${absUrl(path)}#article`,
    headline: guide.title,
    description: guide.description,
    datePublished: guide.published,
    dateModified: guide.updated,
    inLanguage: SITE.language,
    articleSection: guide.category,
    keywords: guide.keywords.join(", "),
    author: ref(SCHEMA_IDS.owner),
    publisher: ref(SCHEMA_IDS.owner),
    isPartOf: ref(SCHEMA_IDS.website),
    mainEntityOfPage: ref(SCHEMA_IDS.page(path)),
    about: [ref(SCHEMA_IDS.brand), ref(SCHEMA_IDS.domain)],
  }
}

export function itemListNode(
  path: string,
  name: string,
  items: { name: string; url: string }[],
): JsonObject {
  return {
    "@type": "ItemList",
    "@id": `${absUrl(path)}#list`,
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: item.url,
    })),
  }
}

export function definedTermSetNode(input: {
  path: string
  name: string
  description: string
  terms: { id: string; term: string; definition: string }[]
}): JsonObject {
  const setId = `${absUrl(input.path)}#termset`
  const pageUrl = absUrl(input.path)
  return {
    "@type": "DefinedTermSet",
    "@id": setId,
    name: input.name,
    description: input.description,
    url: pageUrl,
    inLanguage: SITE.language,
    hasDefinedTerm: input.terms.map((term) => ({
      "@type": "DefinedTerm",
      "@id": `${pageUrl}#${term.id}`,
      name: term.term,
      description: term.definition,
      url: `${pageUrl}#${term.id}`,
      inDefinedTermSet: ref(setId),
    })),
  }
}

export type PageGraphInput = {
  path: string
  type?: "WebPage" | "AboutPage" | "CollectionPage" | "FAQPage"
  name: string
  description: string
  crumbs?: { name: string; path?: string }[]
  mainEntity?: JsonObject | JsonObject[]
  hasPart?: JsonObject | JsonObject[]
  about?: JsonObject | JsonObject[]
  image?: string
  extra?: JsonObject[]
}

export function pageGraph(input: PageGraphInput): JsonObject {
  const {
    path,
    type = "WebPage",
    name,
    description,
    crumbs,
    mainEntity,
    hasPart,
    about,
    image,
    extra = [],
  } = input

  const pageId = SCHEMA_IDS.page(path)
  const pageUrl = absUrl(path)

  const page: JsonObject = {
    "@type": type,
    "@id": pageId,
    url: pageUrl,
    name,
    description,
    inLanguage: SITE.language,
    isPartOf: ref(SCHEMA_IDS.website),
    about: about ?? [ref(SCHEMA_IDS.brand), ref(SCHEMA_IDS.domain)],
  }

  if (mainEntity) page.mainEntity = mainEntity
  if (hasPart) page.hasPart = hasPart
  if (image) {
    page.primaryImageOfPage = {
      "@type": "ImageObject",
      "@id": `${pageUrl}#primaryimage`,
      url: `${SITE.url}${image}`,
      width: SITE.imageWidth,
      height: SITE.imageHeight,
      caption: SITE.imageAlt,
    }
  }
  if (crumbs) page.breadcrumb = ref(`${pageUrl}#breadcrumb`)

  return {
    "@context": "https://schema.org",
    "@graph": [
      ...baseNodes(),
      page,
      ...(crumbs ? [breadcrumbNode(path, crumbs)] : []),
      ...extra,
    ],
  }
}

export function homeGraph(): JsonObject {
  const faqId = SCHEMA_IDS.fragment("/", "faq")
  return pageGraph({
    path: "/",
    name: HOME_TITLE,
    description: BRAND.shortDescription,
    image: SITE.image,
    mainEntity: ref(SCHEMA_IDS.domain),
    hasPart: ref(faqId),
    extra: [
      faqPageNode({
        path: "/",
        id: faqId,
        name: "Talknowzone.com FAQ",
        description: "Answers to common questions about the Talknowzone.com domain opportunity.",
        faqs: HOME_FAQS,
      }),
    ],
  })
}

export function guideGraph(guide: Guide): JsonObject {
  const path = `/guides/${guide.slug}`
  return pageGraph({
    path,
    name: guide.metaTitle,
    description: guide.description,
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: guide.shortTitle, path },
    ],
    mainEntity: ref(`${absUrl(path)}#article`),
    extra: [articleNode(path, guide)],
  })
}

export function applicationsGraph(): JsonObject {
  const path = "/applications"
  const list = itemListNode(
    path,
    "Potential applications for Talknowzone.com",
    APPLICATIONS.map((application) => ({
      name: application.title,
      url: `${absUrl(path)}#${application.id}`,
    })),
  )
  return pageGraph({
    path,
    name: "Potential Applications for Talknowzone.com",
    description:
      "How Talknowzone.com could be used: language learning apps, children’s education, e-learning platforms, AI tutors, communication tools and educational games.",
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Applications", path },
    ],
    mainEntity: list,
  })
}
