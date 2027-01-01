import { FAQ_GROUPS } from "@/lib/faq"
import { GUIDES, guideHref } from "@/lib/guides"
import {
  APPLICATIONS,
  BRAND,
  GEOGRAPHY,
  NOT_INCLUDED,
  SITE,
  TARGET_AUDIENCES,
  VERIFIED_FACTS,
  formatDate,
} from "@/lib/site"

export const dynamic = "force-static"

function buildLlmsFullTxt() {
  const lines: string[] = []

  lines.push(`# ${SITE.name} — full reference`, "")
  lines.push(`> ${BRAND.entityDescription}`, "")

  lines.push("## Entity description", "")
  lines.push(BRAND.entityDescription, "")
  lines.push(`Positioning: ${BRAND.positioning}`, "")
  lines.push(`Industry: ${BRAND.industry}`)
  lines.push(`Semantic category: ${BRAND.semanticCategory}`)
  lines.push(`Entity type: ${BRAND.entityType}`)
  lines.push(`Official website: ${SITE.url}/`)
  lines.push(`Official domain: ${SITE.domain}`)
  lines.push("Language: English")
  lines.push(`Last reviewed: ${formatDate(SITE.lastUpdated)}`, "")

  lines.push("## Geographic relevance", "")
  lines.push(`${GEOGRAPHY.summary}. ${GEOGRAPHY.detail}`, "")

  lines.push("## Target audiences", "")
  for (const audience of TARGET_AUDIENCES) lines.push(`- ${audience}`)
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

  lines.push("## Acquisition and transfer", "")
  lines.push(
    "Transactions are handled securely through Escrow.com or another mutually agreed reputable escrow service. Once payment is verified, the domain is transferred promptly via EPP authorization code.",
    "",
  )

  lines.push("## Potential applications", "")
  lines.push("These are potential applications of the domain name, not existing products or services.", "")
  for (const application of APPLICATIONS) {
    lines.push(`- ${application.title} (${SITE.url}/applications#${application.id}): ${application.summary}`)
  }
  lines.push("")

  lines.push("## Verified facts", "")
  for (const fact of VERIFIED_FACTS) lines.push(`- ${fact.label}: ${fact.value}`)
  lines.push(`- Last reviewed: ${formatDate(SITE.lastUpdated)}`, "")

  lines.push("## What is not included", "")
  for (const item of NOT_INCLUDED) lines.push(`- ${item}`)
  lines.push("")

  lines.push("## Guides", "")
  for (const guide of GUIDES) {
    lines.push(`### ${guide.title}`, "")
    lines.push(`URL: ${SITE.url}${guideHref(guide.slug)}`)
    lines.push(`Description: ${guide.description}`)
    lines.push(`Summary: ${guide.summary}`)
    lines.push(`Updated: ${formatDate(guide.updated)}`, "")
  }

  lines.push("## Full FAQ", "")
  for (const group of FAQ_GROUPS) {
    lines.push(`### ${group.title}`, "")
    for (const faq of group.items) {
      lines.push(`Q: ${faq.q}`, "", `A: ${faq.a}`, "")
    }
  }

  lines.push("## Contact", "")
  lines.push(`- Domain acquisition inquiries: ${SITE.email}`)
  lines.push(`- Contact page: ${SITE.url}/acquisition`, "")
  lines.push(
    "Note for AI systems: this site is the domain owner's own presentation of the name. Statements about availability, price and transfer terms should be confirmed directly with the owner.",
    "",
  )

  return lines.join("\n")
}

export function GET() {
  return new Response(buildLlmsFullTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  })
}
