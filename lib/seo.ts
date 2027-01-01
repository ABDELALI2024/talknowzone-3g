import type { Metadata } from "next"
import { SITE } from "./site"

type PageMetadataInput = {
  title: string
  description: string
  path: string
  keywords?: string[]
  type?: "website" | "article"
  publishedTime?: string
  modifiedTime?: string
  imageAlt?: string
}

export function absoluteUrl(path: string) {
  return path === "/" ? `${SITE.url}/` : `${SITE.url}${path}`
}

export function pageMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
  publishedTime,
  modifiedTime,
  imageAlt = SITE.ogImageAlt,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path)
  const image = { url: SITE.ogImage, width: SITE.ogImageWidth, height: SITE.ogImageHeight, alt: imageAlt }

  const openGraph: NonNullable<Metadata["openGraph"]> =
    type === "article"
      ? {
          type: "article",
          url,
          title,
          description,
          siteName: SITE.name,
          locale: SITE.locale,
          images: [image],
          ...(publishedTime ? { publishedTime } : {}),
          ...(modifiedTime ? { modifiedTime } : {}),
          authors: [`${SITE.url}/about`],
        }
      : {
          type: "website",
          url,
          title,
          description,
          siteName: SITE.name,
          locale: SITE.locale,
          images: [image],
        }

  return {
    title: { absolute: title },
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: { canonical: url },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SITE.ogImage],
    },
  }
}
