import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: "https://talknowzone.com/sitemap.xml", host: "https://talknowzone.com" }
}
