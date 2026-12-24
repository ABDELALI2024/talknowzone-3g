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
import { NOT_INCLUDED, SITE } from "@/lib/site"
import { SCHEMA_IDS, faqPageNode, pageGraph } from "@/lib/structured-data"

const title = "Acquire Talknowzone.com – Inquiry Process & Terms"
const description =
  "How to inquire about acquiring Talknowzone.com: contact the owner, confirm availability and terms, complete your due diligence and transfer the domain safely."

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/acquisition",
  keywords: [
    "acquire Talknowzone.com",
    "buy Talknowzone.com",
    "Talknowzone.com acquisition",
    "how to buy a domain from an owner",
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
    text: "Email the owner with your name, any organisation you represent, what you intend to use the domain for and — if you have one — an offer or budget range.",
  },
  {
    title: "Confirm availability and terms",
    text: "The owner confirms whether Talknowzone.com is still available and discusses price, currency and what the acquisition covers.",
  },
  {
    title: "Do your due diligence",
    text: "Run a trademark clearance search in your markets, review the name’s public registration records (WHOIS / RDAP) and make sure the brand genuinely fits your plans.",
  },
  {
    title: "Agree the terms in writing",
    text: "Record the price, exactly what is included, who covers transfer or escrow fees, and the expected timeline before any money moves.",
  },
  {
    title: "Use an escrow service for payment",
    text: "A recognised domain escrow service or marketplace holds the funds until the transfer is verified. Avoid sending payment directly to a seller without protection.",
  },
  {
    title: "Complete the transfer",
    text: "The owner supplies the authorisation (EPP) code or initiates a registrar push. Confirm you control the domain, then update DNS and contact details. Registrar locks, such as those applied after a recent transfer, can affect timing.",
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
          lede="The domain is offered for acquisition directly by its owner. No asking price is published and there is no checkout — a short email starts the conversation."
        />

        <div className="page-body">
          <div className="container">
            <AnswerBox question="How do I acquire Talknowzone.com?">
              Email the domain owner at {SITE.email} with the subject “Talknowzone.com Acquisition
              Inquiry”. The owner confirms current availability, terms and the transfer method
              directly. No price is published, and no payment should be sent before terms are agreed
              in writing.
            </AnswerBox>

            <section className="page-block" aria-labelledby="offered">
              <h2 id="offered">What is being offered</h2>
              <p>
                The offering described on this site is the domain name <strong>Talknowzone.com</strong>{" "}
                — a .com registration that a buyer can use for a new brand in language learning,
                education technology or communication. The domain is offered as it is; no product or
                business is attached to it.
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
              <h2 id="process">How the process usually works</h2>
              <p>
                Direct domain purchases tend to follow the same sequence. Every step below is a
                standard practice, not a commitment by the owner, who will confirm the method they
                prefer.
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
                  href={`mailto:${SITE.email}?subject=${encodeURIComponent(SITE.inquirySubject)}`}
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
