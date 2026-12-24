export type GuideTocItem = {
  id: string
  label: string
}

export type Guide = {
  slug: string
  title: string
  shortTitle: string
  metaTitle: string
  description: string
  lede: string
  summary: string
  category: string
  keywords: string[]
  published: string
  updated: string
  toc: GuideTocItem[]
}

export const guideHref = (slug: string) => `/guides/${slug}`

export const GUIDES: Guide[] = [
  {
    slug: "how-to-name-an-edtech-startup",
    title: "How to name an EdTech startup: a practical framework",
    shortTitle: "Naming an EdTech startup",
    metaTitle: "How to Name an EdTech Startup – A Practical Framework",
    description:
      "A practical framework for naming an EdTech startup: five tests every name should pass, naming styles, a six-step process, domain checks, trademark screening and common mistakes.",
    lede: "A working framework for founders who need a name learners can recall, schools can trust and a .com can support.",
    summary:
      "Five tests, five naming styles and a six-step process for choosing an education technology name — plus the mistakes that are easiest to avoid.",
    category: "Naming",
    keywords: [
      "how to name an edtech startup",
      "edtech naming ideas",
      "education technology company names",
      "brandable edtech domain",
      "startup naming framework",
    ],
    published: "2026-12-24",
    updated: "2026-12-24",
    toc: [
      { id: "why-edtech-naming-matters", label: "Why EdTech naming is different" },
      { id: "five-tests", label: "Five tests a name must pass" },
      { id: "naming-styles", label: "Pick a naming style" },
      { id: "naming-process", label: "A six-step naming process" },
      { id: "word-building-example", label: "Worked example: talk + now + zone" },
      { id: "naming-mistakes", label: "Mistakes to avoid" },
      { id: "naming-checklist", label: "Naming checklist" },
      { id: "founder-questions", label: "Questions founders ask" },
    ],
  },
  {
    slug: "language-learning-app-branding",
    title: "Language learning app branding: a name that sounds like conversation",
    shortTitle: "Language learning app branding",
    metaTitle: "Language Learning App Branding – Naming & Positioning Guide",
    description:
      "How to approach branding and naming for a language learning app: positioning, naming signals, the role of a .com, recall tests and the mistakes that weaken app brands.",
    lede: "What to settle before you name a language app — and how to choose a name that sounds like the moment a learner speaks.",
    summary:
      "Positioning first, then naming: the signals that fit language learning products, how to test a name before launch and the mistakes that weaken app brands.",
    category: "Branding",
    keywords: [
      "language learning app branding",
      "naming a language learning app",
      "language app name ideas",
      "language learning brand identity",
      "app naming checklist",
    ],
    published: "2026-12-24",
    updated: "2026-12-24",
    toc: [
      { id: "what-learners-buy", label: "What learners are buying" },
      { id: "position-before-naming", label: "Position before naming" },
      { id: "naming-signals", label: "Naming signals that fit" },
      { id: "dot-com-matters", label: "Why the .com still matters" },
      { id: "brand-around-name", label: "Building the brand around it" },
      { id: "test-the-name", label: "Testing a name before launch" },
      { id: "branding-mistakes", label: "Common branding mistakes" },
      { id: "worked-example", label: "Worked example: Talknowzone" },
    ],
  },
  {
    slug: "choosing-a-domain-name-for-an-education-website",
    title: "How to choose a domain name for an education website",
    shortTitle: "Choosing an education domain",
    metaTitle: "How to Choose a Domain Name for an Education Website or App",
    description:
      "A practical guide to choosing a domain name for an education website or app: extensions, length, brandable vs keyword names, due diligence and buying a domain from an owner safely.",
    lede: "Extensions, spelling, due diligence and a safe purchase: the decisions that matter when the domain carries a school, a course or an app.",
    summary:
      "How extensions, length, brandability and due diligence affect an education domain — and how a direct purchase from an owner usually works.",
    category: "Domains",
    keywords: [
      "choosing a domain name for an education website",
      "education domain name",
      ".com domain for edtech",
      "brandable domain vs keyword domain",
      "how to buy a domain from an owner",
      "domain escrow",
    ],
    published: "2026-12-24",
    updated: "2026-12-24",
    toc: [
      { id: "why-domain-matters", label: "Why the domain matters in education" },
      { id: "extensions", label: "Choosing an extension" },
      { id: "brandable-vs-keyword", label: "Brandable vs keyword domains" },
      { id: "length-and-spelling", label: "Length, spelling and sound" },
      { id: "checks-before-buying", label: "Checks before you commit" },
      { id: "buying-from-an-owner", label: "Buying from an owner" },
      { id: "negotiation-factors", label: "What affects a domain’s price" },
      { id: "domain-checklist", label: "Domain checklist" },
      { id: "where-talknowzone-fits", label: "Where Talknowzone.com fits" },
    ],
  },
]

export function getGuide(slug: string): Guide {
  const guide = GUIDES.find((item) => item.slug === slug)
  if (!guide) throw new Error(`Unknown guide: ${slug}`)
  return guide
}
