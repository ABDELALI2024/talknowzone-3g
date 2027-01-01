import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { JsonLd } from "@/components/json-ld"
import {
  AnswerBox,
  Breadcrumbs,
  CtaBand,
  FaqList,
  NoteBox,
  PageHero,
  SiteFooter,
  SiteHeader,
} from "@/components/site-chrome"
import { ACQUISITION_FAQS } from "@/lib/faq"
import { pageMetadata } from "@/lib/seo"
import { INQUIRY_MAILTO, NOT_INCLUDED, SITE } from "@/lib/site"
import { SCHEMA_IDS, faqPageNode, pageGraph } from "@/lib/structured-data"

const title = "Acquire Talknowzone.com – Inquiry Process & Terms"
const description =
  "Talknowzone.com is offered for acquisition directly by its owner. Send an inquiry, agree terms, and complete a secure escrow-protected transfer via EPP authorization code."

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/acquisition",
  keywords: [
    "acquire Talknowzone.com",
    "buy Talknowzone.com",
    "Talknowzone.com acquisition",
    "buy AI language learning domain",
    "EdTech .com domain for sale",
    "voice tutor startup domain name",
    "domain escrow",
    "domain transfer process",
  ],
})

const faqId = SCHEMA_IDS.fragment("/acquisition", "faq")

const graph = pageGraph({
  path: "/acquisition",
  name: title,
  description,
  crumbs: [
    { name: "Home", path: "/" },
    { name: "Acquisition", path: "/acquisition" },
  ],
  mainEntity: { "@id": SCHEMA_IDS.offer },
  hasPart: { "@id": faqId },
  extra: [
    faqPageNode({
      path: "/acquisition",
      id: faqId,
      name: "Talknowzone.com acquisition FAQ",
      description:
        "Answers to common questions about inquiring, negotiating and transferring Talknowzone.com.",
      faqs: ACQUISITION_FAQS,
    }),
  ],
})

const steps = [
  {
    title: "Send an inquiry",
    text: "Email the owner with your name, company if relevant, what you plan to build and — if you have one — an offer or budget range.",
  },
  {
    title: "Confirm availability and terms",
    text: "The owner confirms availability and agrees the price, what the acquisition covers and who covers the escrow fee.",
  },
  {
    title: "Complete secure payment",
    text: "Payment is handled through Escrow.com or another mutually agreed reputable escrow service, which holds the funds until the transfer is verified.",
  },
  {
    title: "Receive the domain",
    text: "Once payment is verified, the domain is transferred promptly via EPP authorization code (or a registrar push). Confirm you control the domain, then update DNS.",
  },
]

export default function AcquisitionPage() {
  return (
    <>
      <JsonLd data={graph} />
      <SiteHeader currentPath="/acquisition" />
      <main id="main">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Acquisition" }]} />
        <PageHero
          eyebrow="Acquisition"
          title="How to inquire about Talknowzone.com"
          lede="Talknowzone.com is offered for acquisition directly by its owner. Email the owner to confirm availability and start a secure, escrow-protected transfer."
        />

        <div className="page-body">
          <div className="container">
            <AnswerBox question="How do I acquire Talknowzone.com?">
              Email the domain owner at {SITE.email} with the subject “{SITE.inquirySubject}”. The
              owner confirms availability and terms directly, and the transfer is completed through
              Escrow.com or another mutually agreed reputable escrow service.
            </AnswerBox>

            <section className="page-block" aria-labelledby="offered">
              <h2 id="offered">What is being offered</h2>
              <p>
                The offering described on this site is the domain name <strong>Talknowzone.com</strong>{" "}
                — a .com registration for a new brand in AI voice tutoring, language learning,
                education technology or live voice communities. It is offered as a domain-only asset.
              </p>
              <p>For clarity, the following are not part of the offering:</p>
              <ul>
                {NOT_INCLUDED.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <NoteBox title="Anything beyond the domain?">
                Ask the owner in writing. This website describes the domain name only, so any
                additional item — from a logo to page content — should be explicitly confirmed in
                the terms you agree.
              </NoteBox>
            </section>

            <section className="page-block" aria-labelledby="process">
              <h2 id="process">How the acquisition works</h2>
              <p>
                Transactions are handled securely through Escrow.com or another mutually agreed
                reputable escrow service. Once payment is verified, the domain is transferred
                promptly via EPP authorization code.
              </p>
              <ol className="step-list">
                {steps.map((step) => (
                  <li className="step-item" key={step.title}>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </li>
                ))}
              </ol>
              <p>
                The <Link href="/guides/choosing-a-domain-name-for-an-education-website">
                domain selection guide
                </Link>{" "}
                explains due diligence and safe purchase practices in more depth.
              </p>
            </section>

            <section className="page-block" aria-labelledby="faq-title" id="faq">
              <h2 id="faq-title">Questions buyers ask</h2>
              <div className="faq-wide">
                <FaqList items={ACQUISITION_FAQS} />
              </div>
            </section>

            <section className="page-block" aria-labelledby="contact">
              <h2 id="contact">Start the conversation</h2>
              <p>
                Include a short description of what you plan to build and the timeline you have in
                mind. That helps the owner respond with useful terms.
              </p>
              <p>
                <a
                  className="cta cta-primary"
                  href={INQUIRY_MAILTO}
                >
                  Email {SITE.email} <ArrowUpRight size={17} />
                </a>
              </p>
              <p>
                Still evaluating the name? Read the{" "}
                <Link href="/domain-profile">domain profile</Link>, the{" "}
                <Link href="/applications">potential applications</Link> and the{" "}
                <Link href="/faq">full FAQ</Link> first.
              </p>
            </section>
          </div>
        </div>

        <CtaBand />
      </main>
      <SiteFooter />
    </>
  )
}
