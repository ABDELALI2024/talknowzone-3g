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
import { pageMetadata } from "@/lib/seo"
import { APPLICATIONS, INQUIRY_MAILTO, SITE } from "@/lib/site"
import { SCHEMA_IDS, pageGraph } from "@/lib/structured-data"

const title = "Talknowzone.com Domain Profile – Meaning & Brand Fit"
const description =
  "An honest domain profile of Talknowzone.com: what the words communicate, which industries and audiences it could suit, its branding possibilities and its limits."

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/domain-profile",
  keywords: [
    "Talknowzone.com domain profile",
    "talknowzone brand",
    "EdTech brandable domain",
    "language learning domain name",
    "domain name for education startup",
  ],
  imageAlt: "A colorful connected learning world representing the Talknowzone.com domain opportunity",
})

const graph = pageGraph({
  path: "/domain-profile",
  name: title,
  description,
  crumbs: [
    { name: "Home", path: "/" },
    { name: "Domain profile", path: "/domain-profile" },
  ],
  mainEntity: { "@id": SCHEMA_IDS.domain },
  image: SITE.image,
})

const soundFacts = [
  { label: "Characters before .com", value: "11 (T-A-L-K-N-O-W-Z-O-N-E)" },
  { label: "Words", value: "Three familiar English words: talk, now, zone" },
  { label: "Syllables", value: "Three: talk · now · zone" },
  { label: "Extension", value: ".com — the most widely recognised top-level domain" },
  { label: "Hyphens or numbers", value: "None" },
]

const sketches = [
  {
    title: "Conversation-first language app",
    text: "A name that puts speaking, not the textbook, at the centre: learners are invited to talk from the first session, with the word “now” carrying a sense of momentum.",
  },
  {
    title: "Children’s speaking and reading club",
    text: "“Zone” reads naturally as a safe, playful place, and the rhythm of the three words is easy for parents to remember and repeat.",
  },
  {
    title: "AI speaking coach",
    text: "For a tool that gives feedback in the moment, “talk” describes the activity and “now” describes the promise of an answer without waiting.",
  },
  {
    title: "Language exchange community",
    text: "A place for people to meet and talk across languages — the name is symmetrical in tone and simple to say aloud in a conversation.",
  },
  {
    title: "Educational talks and micro-lessons",
    text: "“Talk” works as a noun as well as a verb, which leaves room for short audio or video lessons and recorded conversations.",
  },
]

const limits = [
  {
    lead: "It is a compound, not a dictionary word.",
    text: "People may occasionally ask whether “now” and “zone” are one word or two. A clear wordmark and a one-line explanation solve this quickly.",
  },
  {
    lead: "“Zone” is a familiar word in learning brands.",
    text: "The name’s distinctiveness comes from the whole combination rather than from any single part.",
  },
  {
    lead: "It is broad by design.",
    text: "The name does not name a language, subject or teaching method. That keeps it flexible, but the product has to supply the specificity.",
  },
  {
    lead: "No valuation or search data is claimed.",
    text: "This site does not publish search volume, appraisal figures or demand estimates, and none should be inferred from its presentation.",
  },
  {
    lead: "No trademark clearance is claimed.",
    text: "Buyers should run their own trademark search in the classes and countries that matter to them.",
  },
  {
    lead: "Non-English pronunciation is untested here.",
    text: "If you plan to launch in a market where English is not the main language, check local pronunciation and spelling first.",
  },
]

export default function DomainProfilePage() {
  return (
    <>
      <JsonLd data={graph} />
      <SiteHeader currentPath="/domain-profile" />
      <main id="main">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Domain profile" }]} />
        <PageHero
          eyebrow="Domain profile"
          title="A close look at the name Talknowzone."
          lede="The words, the sound, the possible fit and the honest limits of the name — a practical profile for anyone evaluating it."
        />

        <div className="page-body">
          <div className="container">
            <AnswerBox question="Why is Talknowzone.com positioned for education?">
              Talknowzone.com joins “talk” (conversation and speaking practice), “now” (immediacy and
              on-demand learning) and “zone” (a place for an activity). Together they describe a place
              where conversation and learning happen now — a close match to how language learning
              apps, AI tutors and speaking platforms present themselves.
            </AnswerBox>

            <section className="page-block" aria-labelledby="words">
              <h2 id="words">The words behind the name</h2>
              <p>
                Each part of the name does a specific job. Understanding those jobs is the quickest
                way to judge whether the name suits a product idea.
              </p>
              <div className="table-wrap">
                <table className="compare-table">
                  <thead>
                    <tr>
                      <th scope="col">Part</th>
                      <th scope="col">What it says</th>
                      <th scope="col">What a brand could do with it</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Talk</td>
                      <td>Conversation, speaking, a voice</td>
                      <td>Position around speaking practice, tutoring or language exchange rather than silent study</td>
                    </tr>
                    <tr>
                      <td>Now</td>
                      <td>Immediacy, the present moment</td>
                      <td>Promise on-demand help: live conversation, instant feedback, a lesson in a few minutes</td>
                    </tr>
                    <tr>
                      <td>Zone</td>
                      <td>A place or area set aside for something</td>
                      <td>Frame the product as a space: a practice zone, a kids’ zone, a learning zone</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Read in sequence, the three words form a short sentence of brand meaning: a place for
                conversation, right now.
              </p>
            </section>

            <section className="page-block" aria-labelledby="sound">
              <h2 id="sound">How the name sounds and looks</h2>
              <p>
                Talknowzone is written as one word. It is short enough to fit in an app icon, an email
                address and a single line of text, and it uses only common English letters.
              </p>
              <dl className="fact-list">
                {soundFacts.map((fact) => (
                  <div className="fact-row" key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <p>
                Spoken aloud it is three syllables that match three familiar words. The join between
                “now” and “zone” is the one place people may pause when writing it down, so introduce
                the name as three words — talk, now, zone — whenever spelling matters.
              </p>
            </section>

            <section className="page-block" aria-labelledby="industries">
              <h2 id="industries">Which industries could use it</h2>
              <p>
                These are the categories where the name’s vocabulary does the most work. Each card
                links to a fuller discussion on the{" "}
                <Link href="/applications">applications page</Link>.
              </p>
              <div className="card-grid">
                {APPLICATIONS.map((application) => (
                  <Link
                    className="info-card"
                    href={`/applications#${application.id}`}
                    key={application.id}
                  >
                    <h3>{application.title}</h3>
                    <p>{application.summary}</p>
                    <span className="info-card-link">
                      Read the use case <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            <section className="page-block" aria-labelledby="audiences">
              <h2 id="audiences">Which audiences might find it attractive</h2>
              <ul>
                <li>
                  <strong>Early-stage EdTech founders</strong> who need a memorable name before a
                  launch and want a .com rather than a longer or hyphenated alternative.
                </li>
                <li>
                  <strong>Language learning product teams</strong> launching a speaking-first app,
                  conversation club or tutoring service.
                </li>
                <li>
                  <strong>Children’s education brands</strong> looking for a friendly name that works
                  on a parent-facing website and in a classroom.
                </li>
                <li>
                  <strong>AI learning companies</strong> whose pitch is a conversation with an
                  assistant that answers now.
                </li>
                <li>
                  <strong>Brand consultancies and naming agencies</strong> shortlisting candidate
                  domains for a client in education or communication.
                </li>
              </ul>
            </section>

            <section className="page-block" aria-labelledby="possibilities">
              <h2 id="possibilities">Branding possibilities</h2>
              <p>
                The sketches below show how the name could carry a product story. They are
                illustrations of positioning, not products offered on this site.
              </p>
              <ul>
                {sketches.map((sketch) => (
                  <li key={sketch.title}>
                    <strong>{sketch.title}.</strong> {sketch.text}
                  </li>
                ))}
              </ul>
              <NoteBox title="These are possibilities, not products.">
                No company, product, customer or technology is included with the domain. Every idea
                above is a direction a future owner could choose to explore.
              </NoteBox>
            </section>

            <section className="page-block" aria-labelledby="limits">
              <h2 id="limits">Honest limits</h2>
              <p>A fair profile should say what a name does not do as clearly as what it does.</p>
              <ul>
                {limits.map((limit) => (
                  <li key={limit.lead}>
                    <strong>{limit.lead}</strong> {limit.text}
                  </li>
                ))}
              </ul>
            </section>

            <section className="page-block" aria-labelledby="availability">
              <h2 id="availability">Acquisition availability</h2>
              <p>
                Talknowzone.com is offered for acquisition directly by its owner. No asking price is
                published. To confirm current availability, discuss terms or ask about the transfer
                process, email{" "}
                <a href={INQUIRY_MAILTO}>{SITE.email}</a>.
              </p>
              <p>
                <Link className="cta cta-primary" href="/acquisition">
                  See how acquisition works <ArrowUpRight size={17} />
                </Link>
              </p>
            </section>

            <section className="page-block" aria-labelledby="reading">
              <h2 id="reading">Related reading</h2>
              <ul className="link-list">
                <li>
                  <Link href="/guides/how-to-name-an-edtech-startup">
                    How to name an EdTech startup: a practical framework <ArrowUpRight size={15} />
                  </Link>
                </li>
                <li>
                  <Link href="/guides/language-learning-app-branding">
                    Language learning app branding: a name that sounds like conversation <ArrowUpRight size={15} />
                  </Link>
                </li>
                <li>
                  <Link href="/guides/choosing-a-domain-name-for-an-education-website">
                    How to choose a domain name for an education website <ArrowUpRight size={15} />
                  </Link>
                </li>
                <li>
                  <Link href="/about">
                    About Talknowzone.com: facts and status <ArrowUpRight size={15} />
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
