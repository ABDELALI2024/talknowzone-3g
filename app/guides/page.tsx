import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { JsonLd } from "@/components/json-ld"
import {
  AnswerBox,
  Breadcrumbs,
  CtaBand,
  NoteBox,
  PageHero,
  SiteFooter,
  SiteHeader,
} from "@/components/site-chrome"
import { GUIDES, guideHref } from "@/lib/guides"
import { pageMetadata } from "@/lib/seo"
import { absUrl, itemListNode, pageGraph } from "@/lib/structured-data"

const title = "Guides for EdTech Naming & Domain Selection"
const description =
  "Original guides on naming an EdTech startup, branding a language learning app and choosing a domain name for an education website."

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/guides",
  keywords: [
    "edtech naming guide",
    "language learning app branding",
    "education domain name guide",
    "startup naming framework",
    "domain acquisition guide",
  ],
})

const graph = pageGraph({
  path: "/guides",
  type: "CollectionPage",
  name: title,
  description,
  crumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
  ],
  mainEntity: itemListNode(
    "/guides",
    "Guides for EdTech naming and education domains",
    GUIDES.map((guide) => ({ name: guide.title, url: absUrl(guideHref(guide.slug)) })),
  ),
})

export default function GuidesPage() {
  return (
    <>
      <JsonLd data={graph} />
      <SiteHeader currentPath="/guides" />
      <main id="main">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Guides" }]} />
        <PageHero
          eyebrow="Guides & resources"
          title="Naming notes for people building in education."
          lede="Practical, original guides on naming an EdTech company, branding a language learning app and choosing a domain name — written to help you judge any name on its merits, including the one offered on this site."
        />

        <div className="page-body">
          <div className="container">
            <AnswerBox question="How should I use these guides?">
              Each guide is written for founders, product teams and naming decision-makers in
              education technology. Start with the EdTech naming framework, then read the domain or
              branding guide depending on the decision in front of you. The guides are published by
              the owner of Talknowzone.com and say so where the domain is used as an example.
            </AnswerBox>

            <section className="page-block" aria-labelledby="guides-list">
              <h2 id="guides-list">The guides</h2>
              <div className="card-grid card-grid-3">
                {GUIDES.map((guide) => (
                  <Link className="info-card" href={guideHref(guide.slug)} key={guide.slug}>
                    <span className="info-card-tag">{guide.category}</span>
                    <h3>{guide.title}</h3>
                    <p>{guide.summary}</p>
                    <span className="info-card-link">
                      Read the guide <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            <section className="page-block" aria-labelledby="reference">
              <h2 id="reference">Reference pages</h2>
              <p>
                Shorter pages that answer specific questions about the domain and the categories
                around it.
              </p>
              <ul className="link-list">
                <li>
                  <Link href="/domain-profile">
                    Talknowzone.com domain profile <ArrowUpRight size={15} />
                  </Link>
                </li>
                <li>
                  <Link href="/applications">
                    Potential applications for the name <ArrowUpRight size={15} />
                  </Link>
                </li>
                <li>
                  <Link href="/glossary">
                    EdTech and domain terminology glossary <ArrowUpRight size={15} />
                  </Link>
                </li>
                <li>
                  <Link href="/about">
                    About Talknowzone.com: facts and status <ArrowUpRight size={15} />
                  </Link>
                </li>
                <li>
                  <Link href="/faq">
                    Frequently asked questions <ArrowUpRight size={15} />
                  </Link>
                </li>
                <li>
                  <Link href="/acquisition">
                    How the acquisition process works <ArrowUpRight size={15} />
                  </Link>
                </li>
              </ul>
            </section>

            <section className="page-block">
              <NoteBox title="Who writes these guides?">
                They are written and published by the Talknowzone.com domain owner. They are meant
                to be useful whether or not you are interested in this domain, and they mention
                Talknowzone.com only as a disclosed example.
              </NoteBox>
            </section>
          </div>
        </div>

        <CtaBand />
      </main>
      <SiteFooter />
    </>
  )
}
