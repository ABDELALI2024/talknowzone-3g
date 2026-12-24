import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { JsonLd } from "@/components/json-ld"
import {
  AnswerBox,
  Breadcrumbs,
  CtaBand,
  PageHero,
  SiteFooter,
  SiteHeader,
} from "@/components/site-chrome"
import { pageMetadata } from "@/lib/seo"
import { definedTermSetNode, pageGraph } from "@/lib/structured-data"

type Term = {
  id: string
  term: string
  definition: string
}

const EDTECH_TERMS: Term[] = [
  {
    id: "edtech",
    term: "EdTech (education technology)",
    definition:
      "The broad category of software, platforms and services built to support teaching and learning, from classroom tools to consumer learning apps.",
  },
  {
    id: "lms",
    term: "LMS (learning management system)",
    definition:
      "Software that schools and organisations use to deliver courses, assignments and assessments, and to track learner progress.",
  },
  {
    id: "ai-tutor",
    term: "AI tutor",
    definition:
      "A learning tool that uses artificial intelligence to explain concepts, answer questions and adapt practice to a learner’s level, often through conversation.",
  },
  {
    id: "conversational-learning",
    term: "Conversational learning",
    definition:
      "A learning approach built around spoken interaction — practice dialogues, live conversation or AI role-play — rather than silent study alone.",
  },
  {
    id: "cefr",
    term: "CEFR (Common European Framework of Reference for Languages)",
    definition:
      "A six-level scale, from A1 to C2, used widely to describe language proficiency in learning and assessment.",
  },
  {
    id: "gamification",
    term: "Gamification",
    definition:
      "Applying game mechanics such as points, levels, streaks and rewards to learning activities to encourage regular practice.",
  },
  {
    id: "microlearning",
    term: "Microlearning",
    definition:
      "Short, focused lessons — often a few minutes long — designed to fit into a daily routine.",
  },
  {
    id: "spaced-repetition",
    term: "Spaced repetition",
    definition:
      "A study technique that schedules review of material at increasing intervals to strengthen long-term memory.",
  },
  {
    id: "language-exchange",
    term: "Language exchange",
    definition:
      "A format in which two or more people practise each other’s languages, often through a conversation partner or a matching platform.",
  },
  {
    id: "kidstech",
    term: "KidsTech",
    definition:
      "An informal term for technology products designed for children, such as early-learning apps, reading tools and educational games.",
  },
  {
    id: "blended-learning",
    term: "Blended learning",
    definition:
      "A teaching model that combines in-person instruction with online learning activities.",
  },
  {
    id: "formative-assessment",
    term: "Formative assessment",
    definition:
      "Ongoing checks of understanding during learning — quizzes, short tasks and feedback — used to guide teaching rather than to grade.",
  },
]

const DOMAIN_TERMS: Term[] = [
  {
    id: "domain-name",
    term: "Domain name",
    definition:
      "The human-readable address of a website or email service — a name followed by a dot and an extension — that maps to a numeric address on the internet.",
  },
  {
    id: "tld",
    term: "TLD (top-level domain)",
    definition:
      "The final segment of a domain name after the dot, such as .com, .org or .co.uk.",
  },
  {
    id: "dot-com",
    term: ".com",
    definition:
      "The most widely used top-level domain. It is the extension most people type by default, and short .com names tend to see the strongest demand.",
  },
  {
    id: "cctld",
    term: "ccTLD (country-code top-level domain)",
    definition:
      "A two-letter top-level domain tied to a country or territory, such as .de or .co.uk. Often used by services focused on that market.",
  },
  {
    id: "brandable-domain",
    term: "Brandable domain",
    definition:
      "A short, distinctive domain name that becomes recognisable through use, rather than one that describes a service literally.",
  },
  {
    id: "exact-match-domain",
    term: "Exact-match domain",
    definition:
      "A domain built from the words people search for to find a service, such as a category plus a location. Clear and descriptive, but rarely available as a .com.",
  },
  {
    id: "premium-domain",
    term: "Premium domain",
    definition:
      "A domain name that is already registered and offered for sale, often because it is short, memorable or made of common words. Its price is set by the owner or marketplace.",
  },
  {
    id: "domain-registrar",
    term: "Domain registrar",
    definition:
      "A company accredited to register domain names and manage their records on behalf of registrants.",
  },
  {
    id: "epp-code",
    term: "EPP code (authorisation code)",
    definition:
      "A one-time code that a seller provides to unlock a domain for transfer to another registrar.",
  },
  {
    id: "domain-escrow",
    term: "Domain escrow",
    definition:
      "A third-party service that holds a buyer’s payment until a domain transfer is confirmed, protecting both sides in a sale.",
  },
  {
    id: "whois-rdap",
    term: "WHOIS / RDAP",
    definition:
      "Public query systems for looking up a domain’s registration data, such as its creation date, registrar and status.",
  },
  {
    id: "udrp",
    term: "UDRP (Uniform Domain-Name Dispute-Resolution Policy)",
    definition:
      "An ICANN process for resolving disputes over domain names that are alleged to infringe trademark rights.",
  },
]

const ALL_TERMS: Term[] = [...EDTECH_TERMS, ...DOMAIN_TERMS]

const title = "EdTech & Domain Name Glossary – Key Terms Explained"
const description =
  "Clear definitions of common education technology and domain name terms: EdTech, LMS, AI tutor, CEFR, gamification, microlearning, brandable domain, TLD, domain escrow and more."

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/glossary",
  keywords: [
    "edtech glossary",
    "education technology terms",
    "language learning terminology",
    "domain name glossary",
    "what is an LMS",
    "what is a brandable domain",
  ],
})

const termSet = definedTermSetNode({
  path: "/glossary",
  name: "Education technology and domain name glossary",
  description,
  terms: ALL_TERMS,
})

const graph = pageGraph({
  path: "/glossary",
  type: "CollectionPage",
  name: title,
  description,
  crumbs: [
    { name: "Home", path: "/" },
    { name: "Glossary", path: "/glossary" },
  ],
  mainEntity: termSet,
})

function TermGrid({ terms }: { terms: Term[] }) {
  return (
    <div className="term-grid">
      {terms.map((term) => (
        <article className="term-card" id={term.id} key={term.id}>
          <h3>{term.term}</h3>
          <p>{term.definition}</p>
        </article>
      ))}
    </div>
  )
}

export default function GlossaryPage() {
  return (
    <>
      <JsonLd data={graph} />
      <SiteHeader currentPath="/glossary" />
      <main id="main">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Glossary" }]} />
        <PageHero
          eyebrow="Glossary"
          title="Education technology and domain terms, defined."
          lede="Plain definitions for the words founders meet when naming and launching a learning product — from CEFR to country-code TLDs."
        />

        <div className="page-body">
          <div className="container">
            <AnswerBox question="How to use this glossary">
              Each entry is a short, self-contained definition written for founders and buyers. Terms
              are grouped into education technology and domain names, and every entry has its own
              anchor so you can link to it directly.
            </AnswerBox>

            <section className="page-block" aria-labelledby="edtech-terms">
              <h2 id="edtech-terms">Education technology terms</h2>
              <TermGrid terms={EDTECH_TERMS} />
            </section>

            <section className="page-block" aria-labelledby="domain-terms">
              <h2 id="domain-terms">Domain name terms</h2>
              <TermGrid terms={DOMAIN_TERMS} />
            </section>

            <section className="page-block" aria-labelledby="glossary-next">
              <h2 id="glossary-next">Put the terms to work</h2>
              <ul className="link-list">
                <li>
                  <Link href="/guides/how-to-name-an-edtech-startup">
                    How to name an EdTech startup <ArrowUpRight size={15} />
                  </Link>
                </li>
                <li>
                  <Link href="/guides/choosing-a-domain-name-for-an-education-website">
                    How to choose a domain name for an education website <ArrowUpRight size={15} />
                  </Link>
                </li>
                <li>
                  <Link href="/domain-profile">
                    Talknowzone.com domain profile <ArrowUpRight size={15} />
                  </Link>
                </li>
              </ul>
            </section>
          </div>
        </div>

        <CtaBand />
      </main>
      <SiteFooter />
    </>
  )
}
