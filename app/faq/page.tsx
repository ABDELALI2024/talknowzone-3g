import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { JsonLd } from "@/components/json-ld"
import {
  AnswerBox,
  Breadcrumbs,
  CtaBand,
  FaqList,
  PageHero,
  SiteFooter,
  SiteHeader,
} from "@/components/site-chrome"
import { ALL_FAQS, FAQ_GROUPS } from "@/lib/faq"
import { pageMetadata } from "@/lib/seo"
import { INQUIRY_MAILTO, SITE } from "@/lib/site"
import { pageGraph, questionNodes } from "@/lib/structured-data"

const title = "Talknowzone.com FAQ – Domain, Suitability & Acquisition"
const description =
  "Answers to common questions about Talknowzone.com: what the domain is, what the name means, which industries it suits and how to inquire about acquiring it."

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/faq",
  keywords: [
    "Talknowzone.com FAQ",
    "is Talknowzone.com for sale",
    "Talknowzone domain meaning",
    "Talknowzone EdTech domain",
    "how to acquire Talknowzone.com",
  ],
})

const graph = pageGraph({
  path: "/faq",
  type: "FAQPage",
  name: title,
  description,
  crumbs: [
    { name: "Home", path: "/" },
    { name: "FAQ", path: "/faq" },
  ],
  mainEntity: questionNodes(ALL_FAQS),
})

export default function FaqPage() {
  return (
    <>
      <JsonLd data={graph} />
      <SiteHeader currentPath="/faq" />
      <main id="main">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "FAQ" }]} />
        <PageHero
          eyebrow="FAQ"
          title="Questions about Talknowzone.com, answered."
          lede="Straight answers about the domain, the name and the acquisition process — grouped so you can find what matters quickly."
        />

        <div className="page-body">
          <div className="container">
            <AnswerBox question="What is the short version?">
              Talknowzone.com is a .com domain name offered for acquisition directly by its owner. It
              suits a future brand in language learning, EdTech, children’s education, AI education
              or communication. It is not an operating company, and no products, customers or
              revenue are included.
            </AnswerBox>

            <div className="faq-wide">
              {FAQ_GROUPS.map((group) => (
                <section
                  className="faq-group"
                  id={group.id}
                  key={group.id}
                  aria-labelledby={`${group.id}-title`}
                  style={{ scrollMarginTop: "24px" }}
                >
                  <h2 id={`${group.id}-title`}>{group.title}</h2>
                  <FaqList items={group.items} />
                </section>
              ))}

              <section className="faq-group" aria-labelledby="more-title">
                <h2 id="more-title">Where to go next</h2>
                <ul className="link-list">
                  <li>
                    <Link href="/about">
                      About the domain: entity description and verified facts{" "}
                      <ArrowUpRight size={15} />
                    </Link>
                  </li>
                  <li>
                    <Link href="/domain-profile">
                      Domain profile: meaning, brand fit and honest limits{" "}
                      <ArrowUpRight size={15} />
                    </Link>
                  </li>
                  <li>
                    <Link href="/applications">
                      Potential applications for a future brand <ArrowUpRight size={15} />
                    </Link>
                  </li>
                  <li>
                    <Link href="/acquisition">
                      How the acquisition process works <ArrowUpRight size={15} />
                    </Link>
                  </li>
                </ul>
                <p style={{ marginTop: "20px" }}>
                  Question not covered here? Email{" "}
                  <a href={INQUIRY_MAILTO} style={{ color: "var(--blue)" }}>
                    {SITE.email}
                  </a>
                  .
                </p>
              </section>
            </div>
          </div>
        </div>

        <CtaBand />
      </main>
      <SiteFooter />
    </>
  )
}
