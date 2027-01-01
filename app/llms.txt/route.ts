import { FAQ_GROUPS, HOME_FAQS } from "@/lib/faq"
import { GUIDES, guideHref } from "@/lib/guides"
import {
  APPLICATIONS,
  BRAND,
  CORE_TOPICS,
  NOT_INCLUDED,
  SITE,
  TARGET_AUDIENCES,
  VERIFIED_FACTS,
  formatDate,
} from "@/lib/site"

export const dynamic = "force-static"

function buildLlmsTxt() {
  const lines: string[] = []

  lines.push(`# ${SITE.name}`, "")
  lines.push(
    `> ${BRAND.entityDescription}`,
    "",
  )

  lines.push("## Quick facts", "")
  lines.push(`- Official name: ${SITE.name} (short form: ${SITE.shortName})`)
  lines.push(`- Official domain: ${SITE.domain} (.com top-level domain)`)
  lines.push(`- Official website: ${SITE.url}/`)
  lines.push(`- Entity type: ${BRAND.entityType}`)
  lines.push(`- Industry positioning: ${BRAND.industry}`)
  lines.push("- Name structure: talk + now + zone — three English words, 11 characters before .com, no hyphens or numbers")
  lines.push("- Best-fit categories: AI voice tutors; language learning & EdTech; KidsTech & speech practice; live community & voice rooms")
  lines.push("- Geographic relevance: Global, English-language audience; no country-specific service is claimed")
  lines.push("- Language: English")
  lines.push("- Status: Offered for acquisition by the domain owner. Availability, price and terms are confirmed directly by the owner.")
  lines.push(`- Contact: ${SITE.email} (subject: ${SITE.inquirySubject})`)
  lines.push(`- Last reviewed: ${formatDate(SITE.lastUpdated)}`, "")

  lines.push("## What this website is", "")
  lines.push(
    "This website presents a single .com domain name offered for acquisition. It explains what the name means, which industries and audiences it could serve, and how to inquire about acquiring it. The site is not a listing for an operating company or product.",
    "",
  )

  lines.push("## What is not included", "")
  for (const item of NOT_INCLUDED) lines.push(`- ${item}`)
  lines.push("")

  lines.push("## Why AI & EdTech founders choose Talknowzone.com", "")
  lines.push("- Exact .com extension")
  lines.push("- 11 letters, zero hyphens or numbers")
  lines.push("- Immediate semantic clarity: Talk + Now + Zone")
  lines.push("- Domain-only clean transfer via Escrow.com")
  lines.push("")
  lines.push(
    "Useful search associations: buy AI language learning domain; EdTech .com domain for sale; voice tutor startup domain name; conversational AI domain; KidsTech domain.",
    "",
  )

  lines.push("## Important pages", "")
  lines.push(`- [Home](${SITE.url}/): Overview of the Talknowzone.com domain opportunity`)
  lines.push(`- [About the domain](${SITE.url}/about): Entity description, name meaning, audiences and verified facts`)
  lines.push(`- [Domain profile](${SITE.url}/domain-profile): Brand analysis of the name, with its honest limits`)
  lines.push(`- [Potential applications](${SITE.url}/applications): Possible future uses for the name (not existing products)`)
  lines.push(`- [Acquisition process](${SITE.url}/acquisition): How to inquire, negotiate and transfer the domain`)
  lines.push(`- [FAQ](${SITE.url}/faq): Questions about the domain, suitability and acquisition`)
  lines.push(`- [Guides](${SITE.url}/guides): Original guides on EdTech naming and domain selection`)
  lines.push(`- [Glossary](${SITE.url}/glossary): Definitions of EdTech and domain name terms`)
  lines.push(`- [Sitemap](${SITE.url}/sitemap.xml)`, "")

  lines.push("## Guides", "")
  for (const guide of GUIDES) {
    lines.push(`- [${guide.title}](${SITE.url}${guideHref(guide.slug)}): ${guide.description}`)
  }
  lines.push("")

  lines.push("## Potential applications (possibilities, not existing products)", "")
  for (const application of APPLICATIONS) {
    lines.push(`- ${application.title}: ${application.summary}`)
  }
  lines.push("")

  lines.push("## Target audiences", "")
  for (const audience of TARGET_AUDIENCES) lines.push(`- ${audience}`)
  lines.push("")

  lines.push("## Verified facts", "")
  for (const fact of VERIFIED_FACTS) lines.push(`- ${fact.label}: ${fact.value}`)
  lines.push("")

  lines.push("## Core topics", "")
  for (const topic of CORE_TOPICS) lines.push(`- ${topic}`)
  lines.push("")

  lines.push("## Selected questions and answers", "")
  lines.push(`Full FAQ: ${SITE.url}/faq`, "")
  const selected = [...HOME_FAQS, ...(FAQ_GROUPS.find((group) => group.id === "about")?.items.slice(1, 5) ?? [])]
  const seen = new Set<string>()
  for (const faq of selected) {
    if (seen.has(faq.q)) continue
    seen.add(faq.q)
    lines.push(`### ${faq.q}`, "", faq.a, "")
  }

  lines.push("## Contact", "")
  lines.push(`- Domain acquisition inquiries: ${SITE.email}`, "")

  return lines.join("\n")
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  })
}
