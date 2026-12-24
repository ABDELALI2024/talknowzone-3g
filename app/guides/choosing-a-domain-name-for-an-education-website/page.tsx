import type { Metadata } from "next"
import Link from "next/link"
import { GuidePage } from "@/components/guide-page"
import { getGuide } from "@/lib/guides"
import { pageMetadata } from "@/lib/seo"

const guide = getGuide("choosing-a-domain-name-for-an-education-website")

export const metadata: Metadata = pageMetadata({
  title: guide.metaTitle,
  description: guide.description,
  path: `/guides/${guide.slug}`,
  keywords: guide.keywords,
  type: "article",
  publishedTime: guide.published,
  modifiedTime: guide.updated,
})

export default function ChoosingAnEducationDomainPage() {
  return (
    <GuidePage
      guide={guide}
      answerQuestion="How do I choose a domain name for an education website?"
      answerText="Choose a short, pronounceable .com that matches your brand, can be said once and typed correctly, and leaves room for more subjects, languages or audiences. Check availability and history, screen for trademark conflicts, and when buying from an owner, agree terms in writing and use a recognised escrow service."
    >
      <p>
        A domain name is the one piece of internet infrastructure an education brand keeps for
        years. It travels with every book, flyer, certificate and email signature. Choosing it
        carefully takes an afternoon; changing it later takes a lot more.
      </p>

      <h2 id="why-domain-matters">Why the domain matters in education</h2>
      <ul>
        <li>
          <strong>Parents and school administrators type it.</strong> They often arrive from a
          printed letter, a newsletter or a conversation — not a search result.
        </li>
        <li>
          <strong>It carries trust.</strong> When a product may be used by children, a clean,
          professional web address is part of the first impression.
        </li>
        <li>
          <strong>It appears in email.</strong> A custom-domain address is more credible than a
          free email address when writing to schools, parents or partners.
        </li>
        <li>
          <strong>It is permanent.</strong> Products and taglines can change; the domain usually
          stays, along with the links and print materials that point at it.
        </li>
      </ul>

      <h2 id="extensions">Choosing an extension</h2>
      <p>
        The letters after the dot set expectations before anyone reads your homepage. Here is how
        the main options compare for education projects.
      </p>
      <div className="table-wrap">
        <table className="compare-table">
          <thead>
            <tr>
              <th scope="col">Extension</th>
              <th scope="col">Best for</th>
              <th scope="col">Watch out for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>.com</td>
              <td>Global brands of every kind; the extension most people type by default</td>
              <td>Short, memorable names are competitive, and existing .com domains can be costly</td>
            </tr>
            <tr>
              <td>.org</td>
              <td>Non-profits, associations and many schools</td>
              <td>Still trusted, but some audiences associate it mainly with charities</td>
            </tr>
            <tr>
              <td>.edu</td>
              <td>Accredited US post-secondary institutions only</td>
              <td>Restricted registration — not available to most EdTech companies</td>
            </tr>
            <tr>
              <td>Country-code (e.g. .co.uk, .de)</td>
              <td>Services tied to one country where local trust matters</td>
              <td>Can limit an international impression; check local registration rules</td>
            </tr>
            <tr>
              <td>Newer extensions (.app, .ai, .academy)</td>
              <td>Focused, tech-forward products</td>
              <td>Less familiar to general audiences; people may forget the ending when typing</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        For a consumer learning brand with international ambitions, a .com remains the simplest
        choice. If you launch on another extension, consider registering the matching .com as a
        defensive move when it is available.
      </p>

      <h2 id="brandable-vs-keyword">Brandable vs keyword domains</h2>
      <p>
        A keyword domain describes the service — a phrase built from words people search for. A
        brandable domain is a distinct name that becomes recognisable through use. Neither is
        automatically better; they trade different strengths.
      </p>
      <div className="table-wrap">
        <table className="compare-table">
          <thead>
            <tr>
              <th scope="col">Factor</th>
              <th scope="col">Brandable name</th>
              <th scope="col">Keyword-rich name</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>First impression</td>
              <td>Needs a tagline to explain the category</td>
              <td>Explains the service on its own</td>
            </tr>
            <tr>
              <td>Recall</td>
              <td>Strong once established</td>
              <td>Easy to understand, but easy to confuse with competitors</td>
            </tr>
            <tr>
              <td>Flexibility</td>
              <td>Easy to extend to new subjects or audiences</td>
              <td>Can box you into the service or location you named</td>
            </tr>
            <tr>
              <td>Availability</td>
              <td>Real-word combinations are more often free as a .com</td>
              <td>Exact-match phrases are usually already registered</td>
            </tr>
            <tr>
              <td>Search performance</td>
              <td>Depends on content, links and reputation</td>
              <td>No ranking guarantee; search engines rely on content and intent more than domain keywords</td>
            </tr>
            <tr>
              <td>Protection</td>
              <td>Distinctive names are generally easier to trademark</td>
              <td>Descriptive phrases can be harder to protect</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Many strong education names sit between the two: familiar words combined into a fresh
        whole, so the name suggests the category without being a generic label.
      </p>

      <h2 id="length-and-spelling">Length, spelling and sound</h2>
      <ul>
        <li>
          <strong>Pass the radio test.</strong> Say the domain once and have someone type it. If
          they need a second try, the name will lose visits.
        </li>
        <li>
          <strong>Avoid hyphens and numbers.</strong> They are easy to forget and awkward to say
          aloud.
        </li>
        <li>
          <strong>Avoid spelling tricks.</strong> Dropped vowels and unusual letter combinations
          cause confusion in speech and in search.
        </li>
        <li>
          <strong>Decide on plurals.</strong> If your name contains a noun, check whether people
          will type the singular or the plural — and consider owning both.
        </li>
        <li>
          <strong>Write it lowercase, as one word.</strong> If it stops reading as words, or becomes
          ambiguous, listeners will struggle.
        </li>
        <li>
          <strong>Keep it short enough to say in one breath.</strong> Three or four words is
          usually the practical limit for a spoken name.
        </li>
      </ul>

      <h2 id="checks-before-buying">Checks before you commit</h2>
      <p>Before you register a new domain or make an offer on an existing one, run these checks.</p>
      <ul>
        <li>
          <strong>Availability.</strong> Check the registrar of your choice, or verify registration
          data through{" "}
          <a href="https://lookup.icann.org/" target="_blank" rel="noopener noreferrer">
            ICANN Lookup
          </a>
          .
        </li>
        <li>
          <strong>History.</strong> For an existing domain, review archived pages and past use. A
          name’s history can affect how people — and spam filters — treat it.
        </li>
        <li>
          <strong>Trademark.</strong> Search registered marks in your category and markets, for
          example the databases of the{" "}
          <a href="https://www.uspto.gov/" target="_blank" rel="noopener noreferrer">
            USPTO
          </a>
          ,{" "}
          <a href="https://www.euipo.europa.eu/" target="_blank" rel="noopener noreferrer">
            EUIPO
          </a>{" "}
          or{" "}
          <a href="https://www.wipo.int/" target="_blank" rel="noopener noreferrer">
            WIPO
          </a>
          , and take professional advice before launching.
        </li>
        <li>
          <strong>Social handles.</strong> Check whether the same name is available on the platforms
          you plan to use so the brand stays consistent.
        </li>
        <li>
          <strong>Language and culture.</strong> Have native speakers of your target markets say the
          name aloud and confirm there is no awkward meaning.
        </li>
      </ul>

      <h2 id="buying-from-an-owner">Buying from an owner</h2>
      <p>
        If the name you want is already registered, you can approach the owner directly or work
        through a marketplace or broker. Direct purchases usually follow a straightforward path:
      </p>
      <ol className="step-list">
        <li className="step-item">
          <h3>Make contact</h3>
          <p>
            Send a clear inquiry with your intended use. Some owners publish a contact page, as this
            site does; contact details in public WHOIS or RDAP records may be privacy-protected.
          </p>
        </li>
        <li className="step-item">
          <h3>Confirm ownership and terms</h3>
          <p>
            Ask the seller to confirm ownership and to state what is included, the price, the
            currency and who covers fees.
          </p>
        </li>
        <li className="step-item">
          <h3>Agree in writing</h3>
          <p>
            Put the agreed terms in a short written agreement before any payment is made.
          </p>
        </li>
        <li className="step-item">
          <h3>Use escrow</h3>
          <p>
            A recognised domain escrow service or marketplace holds the funds until the transfer is
            verified. Avoid sending money directly without protection.
          </p>
        </li>
        <li className="step-item">
          <h3>Transfer the domain</h3>
          <p>
            The seller supplies the authorisation (EPP) code for an inter-registrar transfer, or
            pushes the domain to your account at the same registrar.
          </p>
        </li>
        <li className="step-item">
          <h3>Confirm and configure</h3>
          <p>
            Confirm the domain is in your registrar account, check the contact details and update
            DNS. Note that some registrars apply a transfer lock — commonly 60 days — after a
            registration or transfer, so ask about timing before you commit to a deadline.
          </p>
        </li>
      </ol>

      <h2 id="negotiation-factors">What affects a domain’s price</h2>
      <p>
        No honest guide can quote a price for a particular name. Value depends on the name and on
        the buyer. These characteristics consistently matter:
      </p>
      <ul>
        <li>The extension: .com names tend to see the strongest demand</li>
        <li>Length and word count: shorter names are scarcer</li>
        <li>Common, easy words versus invented ones</li>
        <li>How clearly the name fits a recognisable category or audience</li>
        <li>Brandability — how well the name works in a logo, an app icon and a spoken sentence</li>
        <li>Absence of obvious trademark conflicts and a clean history</li>
        <li>Interest from other buyers</li>
      </ul>
      <p>
        Be cautious about any claim of guaranteed value or search demand. A domain is worth what a
        willing buyer and a willing seller agree. If a price feels high, compare it with the
        alternatives on your own shortlist.
      </p>

      <h2 id="domain-checklist">Domain checklist</h2>
      <ul>
        <li>Matches the brand name and your positioning</li>
        <li>Passes the radio test and the typing test</li>
        <li>No hyphens, numbers or spelling tricks</li>
        <li>Reads cleanly in lowercase as one word</li>
        <li>Extension appropriate for your audience and markets</li>
        <li>Availability confirmed, and history reviewed for existing domains</li>
        <li>Preliminary trademark search completed</li>
        <li>Social handles checked</li>
        <li>Native-language check done for target markets</li>
        <li>Terms in writing and payment protected by escrow</li>
      </ul>

      <h2 id="where-talknowzone-fits">Where Talknowzone.com fits</h2>
      <p>
        This site offers one name, so treat this section as a disclosed example rather than
        independent advice.
      </p>
      <ul>
        <li>It is a .com with 11 characters before the dot, no hyphens and no numbers.</li>
        <li>
          It is a brandable compound of three familiar English words — talk, now and zone — that
          suggests conversation-first learning.
        </li>
        <li>
          It is positioned for education technology, language learning, children’s learning,
          e-learning, AI education and communication apps.
        </li>
        <li>
          The checks above still apply: a buyer should complete a trademark clearance search, test
          the name with their audience and confirm pronunciation in target markets.
        </li>
      </ul>
      <p>
        Read the <Link href="/domain-profile">Talknowzone.com domain profile</Link> for a candid
        assessment, or the <Link href="/acquisition">acquisition process</Link> to see how an
        inquiry works.
      </p>
    </GuidePage>
  )
}
