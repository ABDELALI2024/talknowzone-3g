import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { JsonLd } from "@/components/json-ld"
import { AnswerBox, Breadcrumbs, CtaBand, PageHero, SiteFooter, SiteHeader } from "@/components/site-chrome"
import { pageMetadata } from "@/lib/seo"
import {
  BRAND,
  GEOGRAPHY,
  NOT_INCLUDED,
  SITE,
  TARGET_AUDIENCES,
  VERIFIED_FACTS,
  formatDate,
} from "@/lib/site"
import { SCHEMA_IDS, pageGraph } from "@/lib/structured-data"

const title = "About Talknowzone.com – Domain Identity, Facts & Status"
const description =
  "What Talknowzone.com is, what the name means, which industries it suits, who it is for, and what is and is not included in its acquisition offering."

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/about",
  keywords: [
    "about Talknowzone.com",
    "Talknowzone.com domain",
    "talknowzone meaning",
    "Talknowzone industry",
    "EdTech domain for sale",
  ],
})

const graph = pageGraph({
  path: "/about",
  type: "AboutPage",
  name: title,
  description,
  crumbs: [
    { name: "Home", path: "/" },
    { name: "About the domain", path: "/about" },
  ],
  mainEntity: { "@id": SCHEMA_IDS.domain },
  image: SITE.image,
})

const nameParts = [
  {
    word: "Talk",
    sense: "Speech, conversation, speaking",
    signal: "Speaking practice, voice-first learning, language exchange and tutoring",
  },
  {
    word: "Now",
    sense: "At this moment, immediately",
    signal: "On-demand learning, instant feedback, daily practice and live conversation",
  },
  {
    word: "Zone",
    sense: "A place or area set aside for something",
    signal: "A product environment: practice zone, kids’ zone, learning zone, play zone",
  },
]

export default function AboutPage() {
  return (
    <>
      <JsonLd data={graph} />
      <SiteHeader currentPath="/about" />
      <main id="main">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "About the domain" }]} />
        <PageHero
          eyebrow="About the domain"
          title="Talknowzone.com, clearly explained."
          lede="This page is the reference description of the name: what it is, what it means, who it could serve and what an acquisition does not include."
        />

        <div className="page-body">
          <div className="container">
            <AnswerBox question="What is Talknowzone.com?">
              {BRAND.entityDescription}
            </AnswerBox>

            <section className="page-block" aria-labelledby="entity">
              <h2 id="entity">One domain name, stated plainly</h2>
              <p>
                Talknowzone.com is a single web address in the .com top-level domain. It is offered for
                acquisition directly by its owner as a name for a future brand in learning, language
                or communication. {BRAND.positioning}
              </p>
              <p>
                Everything on this website describes that opportunity. The site is not a product
                listing for a business, and it should not be read as one. Where it mentions apps,
                platforms or services, those are potential applications of the name — ideas about what
                a future owner could build.
              </p>
            </section>

            <section className="page-block" aria-labelledby="meaning">
              <h2 id="meaning">What the name means</h2>
              <p>
                Talknowzone is made of three common English words placed together. Each one carries a
                small piece of meaning that a brand can use.
              </p>
              <div className="table-wrap">
                <table className="compare-table">
                  <thead>
                    <tr>
                      <th scope="col">Word</th>
                      <th scope="col">Literal sense</th>
                      <th scope="col">Signal for a brand</th>
                    </tr>
                  </thead>
                  <tbody>
                    {nameParts.map((part) => (
                      <tr key={part.word}>
                        <td>{part.word}</td>
                        <td>{part.sense}</td>
                        <td>{part.signal}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                Read together, the words describe a place where conversation happens right now — a
                close match for how language learning apps, AI tutors and speaking platforms describe
                themselves. The{" "}
                <Link href="/domain-profile">full domain profile</Link> examines the sound, spelling
                and brand fit in more detail.
              </p>
            </section>

            <section className="page-block" aria-labelledby="fit">
              <h2 id="fit">Which industry does Talknowzone.com belong to?</h2>
              <p>
                The name is positioned for <strong>education technology (EdTech) and language
                learning</strong>. Related categories that fit the vocabulary include e-learning,
                children’s education, AI-powered education, communication apps and educational games.
                The asset itself is a domain name; those industries describe where the name is
                intended to work, not what the domain currently does.
              </p>
              <p>
                The site is written for a global, English-language audience. See the{" "}
                <Link href="/applications">potential applications</Link> for a closer look at how the
                name would read in each category.
              </p>
            </section>

            <section className="page-block" aria-labelledby="audience">
              <h2 id="audience">Who might consider it</h2>
              <ul>
                {TARGET_AUDIENCES.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="page-block" aria-labelledby="geography">
              <h2 id="geography">Geographic relevance</h2>
              <p>
                <strong>{GEOGRAPHY.summary}.</strong> {GEOGRAPHY.detail}
              </p>
              <p>
                Buyers planning a brand for a specific non-English market should test how the three
                words are pronounced and spelled locally before committing.
              </p>
            </section>

            <section className="page-block" aria-labelledby="facts">
              <h2 id="facts">Verified facts</h2>
              <p>
                These are the facts this site states about the domain. Anything not listed here should
                be confirmed with the owner before you rely on it.
              </p>
              <dl className="fact-list">
                {VERIFIED_FACTS.map((fact) => (
                  <div className="fact-row" key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>
                      {fact.value === SITE.email ? (
                        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                      ) : (
                        fact.value
                      )}
                    </dd>
                  </div>
                ))}
                <div className="fact-row">
                  <dt>Last reviewed</dt>
                  <dd>{formatDate(SITE.lastUpdated)}</dd>
                </div>
              </dl>
            </section>

            <section className="page-block" aria-labelledby="not-included">
              <h2 id="not-included">What is not included</h2>
              <p>To keep the offering unambiguous, here is what the domain listing does not claim:</p>
              <ul>
                {NOT_INCLUDED.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="page-block" aria-labelledby="confirm">
              <h2 id="confirm">How to confirm availability</h2>
              <p>
                Availability, price and transfer terms are confirmed directly by the domain owner. The{" "}
                <Link href="/acquisition">acquisition process</Link> explains how an inquiry usually
                proceeds, and the <Link href="/faq">FAQ</Link> answers the most common questions.
              </p>
              <p>
                <a className="cta cta-primary" href={`mailto:${SITE.email}?subject=Talknowzone.com%20Acquisition%20Inquiry`}>
                  Email the domain owner <ArrowUpRight size={17} />
                </a>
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
