import type { Metadata } from "next"
import Link from "next/link"
import { GuidePage } from "@/components/guide-page"
import { getGuide } from "@/lib/guides"
import { pageMetadata } from "@/lib/seo"

const guide = getGuide("how-to-name-an-edtech-startup")

export const metadata: Metadata = pageMetadata({
  title: guide.metaTitle,
  description: guide.description,
  path: `/guides/${guide.slug}`,
  keywords: guide.keywords,
  type: "article",
  publishedTime: guide.published,
  modifiedTime: guide.updated,
})

export default function HowToNameAnEdTechStartupPage() {
  return (
    <GuidePage
      guide={guide}
      answerQuestion="What makes a good EdTech startup name?"
      answerText="A strong EdTech startup name is easy to say and spell, signals learning or communication without limiting you to one product, and comes with an available .com and social handles. Start from your audience and teaching method, generate names in several styles, then screen them for recall, domain availability and trademark conflicts before choosing."
    >
      <p>
        Most founders treat naming as a creative interruption to building. In practice, a name is
        the first thing a learner, a parent or a school administrator repeats to someone else — and
        the handle they will type, spell and search for years. This guide sets out a repeatable way
        to choose one.
      </p>

      <h2 id="why-edtech-naming-matters">Why EdTech naming is different</h2>
      <p>
        Education technology is sold to an unusually mixed audience: children, teenagers, adult
        learners, parents, teachers, school leaders and corporate training teams. Each group reads a
        name differently, and a name has to survive all of them.
      </p>
      <ul>
        <li>
          <strong>Parents and schools are buying trust.</strong> A name that sounds responsible and
          clear reassures the adults who approve a product for a child.
        </li>
        <li>
          <strong>Learners are buying a habit.</strong> The name will appear on a home screen every
          day, so it should feel good to say and easy to remember when a friend asks what app they
          are using.
        </li>
        <li>
          <strong>Institutions buy slowly.</strong> A name that is easy to spell makes emails,
          invoices and references simpler across a long procurement process.
        </li>
        <li>
          <strong>Education products expand.</strong> A company that starts with one language, one
          age group or one subject usually adds others. Naming for the first lesson is a common way
          to outgrow a name within two years.
        </li>
      </ul>

      <h2 id="five-tests">Five tests a name must pass</h2>
      <p>
        Before a name reaches a shortlist, make it pass five tests. Each takes minutes, and each
        catches a different expensive mistake.
      </p>
      <ol>
        <li>
          <strong>Pronounce it — the radio test.</strong> Say the name once aloud, as if on a
          podcast or a phone call. If the listener cannot repeat it back correctly, the name will be
          misspelled in search and in word of mouth.
        </li>
        <li>
          <strong>Spell it — the typing test.</strong> Say the name once and have someone else type
          it. If they need a second attempt or ask “with a hyphen?”, the domain will lose direct
          visits.
        </li>
        <li>
          <strong>Check what it means.</strong> Read the words literally and listen for unintended
          associations — in English and in the languages of the markets you plan to enter.
        </li>
        <li>
          <strong>Stretch it.</strong> Does the name still work when you add a second subject, a
          second age group or a second language? If it only describes your launch lesson, it is a
          name you will outgrow.
        </li>
        <li>
          <strong>Own it.</strong> Is the matching .com available, are the social handles free, and
          does a preliminary trademark search show a conflicting mark in your category? A name you
          cannot own is a slogan, not a brand.
        </li>
      </ol>

      <h2 id="naming-styles">Pick a naming style</h2>
      <p>
        Nearly every EdTech name falls into one of five styles. Each has a trade-off between
        clarity, distinctiveness and cost.
      </p>
      <div className="table-wrap">
        <table className="compare-table">
          <thead>
            <tr>
              <th scope="col">Style</th>
              <th scope="col">How it works</th>
              <th scope="col">Strengths</th>
              <th scope="col">Watch out for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Descriptive</td>
              <td>Says what the product is, often as a phrase (for example “Online Math Tutor”)</td>
              <td>Instant clarity; easy for parents and schools to understand</td>
              <td>Generic and hard to protect; the .com is often taken or very long</td>
            </tr>
            <tr>
              <td>Suggestive</td>
              <td>Hints at the outcome or feeling (“Bright Path Learning”)</td>
              <td>Memorable and brandable; room to grow</td>
              <td>Meaning is subjective; check the associations you did not intend</td>
            </tr>
            <tr>
              <td>Compound</td>
              <td>Two or three real words joined into one (talk + now + zone)</td>
              <td>Descriptive yet ownable when the combination is fresh; reads as familiar words</td>
              <td>Length; the join points can raise spelling questions</td>
            </tr>
            <tr>
              <td>Invented</td>
              <td>A new word or blend, often built from a root plus a suffix</td>
              <td>Distinctive; easier to trademark; short domains are more attainable</td>
              <td>Needs a sentence of explanation; pronunciation can vary</td>
            </tr>
            <tr>
              <td>Abstract</td>
              <td>A real but unrelated word lifted out of context</td>
              <td>Highly brandable and memorable once established</td>
              <td>Marketing has to attach the meaning; the domain may be costly</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Most education brands land on suggestive or compound names because they balance clarity
        with room to grow. Whichever style you choose, consistency matters: the name, the tagline
        and the visual identity should tell the same story.
      </p>

      <h2 id="naming-process">A six-step naming process</h2>
      <p>
        A name chosen in twenty minutes tends to be the first familiar idea rather than the best
        one. A structured process takes a few days and produces a shortlist you can defend to a
        co-founder, a board or an investor.
      </p>
      <ol className="step-list">
        <li className="step-item">
          <h3>Define the audience and the promise</h3>
          <p>
            Write one sentence: “We help [audience] do [outcome] in [way].” Everything else follows
            from it.
          </p>
        </li>
        <li className="step-item">
          <h3>Build word banks</h3>
          <p>
            Collect about twenty verbs, twenty nouns, ten time words, ten place words and ten
            outcome words connected to your promise. Keep the lists broad — you are hunting for
            combinations, not single words.
          </p>
        </li>
        <li className="step-item">
          <h3>Generate widely, then filter</h3>
          <p>
            Aim for 60 to 100 candidates across at least three styles. Do not judge while generating:
            volume first, then cut.
          </p>
        </li>
        <li className="step-item">
          <h3>Run the five tests</h3>
          <p>
            Score each candidate against pronounce, spell, mean, stretch and own. Keep eight to ten
            names standing.
          </p>
        </li>
        <li className="step-item">
          <h3>Check availability and conflicts</h3>
          <p>
            Look up the .com and social handles for your top names, then do a preliminary trademark
            search and a language check for your target markets.
          </p>
        </li>
        <li className="step-item">
          <h3>Test with real people</h3>
          <p>
            Say the shortlisted names to learners, parents and colleagues. Wait a day, then ask them
            to recall and spell the names. What survives is your answer.
          </p>
        </li>
      </ol>

      <h2 id="word-building-example">Worked example: talk + now + zone</h2>
      <p>
        Take three word banks from step two — a speaking verb (talk, speak, say), a time cue (now,
        today, daily) and a place word (zone, room, club, world). Combining one word from each
        produces candidates such as <strong>talk + now + zone = Talknowzone</strong>.
      </p>
      <p>
        Talknowzone.com is the domain offered on this site, so treat it as a disclosed example
        rather than a neutral recommendation. It shows what the compound style looks like in
        practice: a name that states the activity (talking), the moment (now) and the space (zone)
        without naming a language, an age group or a teaching method. It is a .com of 11 characters
        with no hyphens or numbers.
      </p>
      <p>
        The same exercise will produce dozens of alternatives. Judge each one against the tests
        above: is it easy to say, easy to spell, broad enough to grow into and available to own?
        See the <Link href="/domain-profile">Talknowzone.com domain profile</Link> for a candid
        assessment that includes the name’s limits.
      </p>

      <h2 id="naming-mistakes">Mistakes to avoid</h2>
      <ul>
        <li>
          <strong>Choosing a name you have to explain.</strong> If the meaning needs a sentence, the
          name is not working yet.
        </li>
        <li>
          <strong>Spelling tricks.</strong> Dropped vowels, unusual letter combinations, hyphens and
          numbers all cost direct visits.
        </li>
        <li>
          <strong>Naming for the first product only.</strong> A name that locks in one language or
          one age group becomes a ceiling.
        </li>
        <li>
          <strong>Looking too close to a known brand.</strong> Borrowed sounds can create legal risk
          and confuse learners.
        </li>
        <li>
          <strong>Ignoring other languages.</strong> Check that the word does not mean something
          awkward in your launch markets.
        </li>
        <li>
          <strong>Skipping the trademark search.</strong> Domain availability says nothing about
          trademark rights.
        </li>
        <li>
          <strong>Expecting a keyword domain to guarantee rankings.</strong> Search engines rely on
          content, links and intent; a keyword in the domain is at most a small signal.
        </li>
        <li>
          <strong>Buying from an unverified seller without escrow.</strong> Use a recognised domain
          escrow service or marketplace. The{" "}
          <Link href="/guides/choosing-a-domain-name-for-an-education-website">
            domain selection guide
          </Link>{" "}
          covers due diligence in detail.
        </li>
      </ul>

      <h2 id="naming-checklist">Naming checklist</h2>
      <ul>
        <li>Audience and promise written in one sentence</li>
        <li>At least three naming styles explored</li>
        <li>60 or more candidates generated before filtering</li>
        <li>Shortlist passes the pronounce, spell, mean, stretch and own tests</li>
        <li>.com availability checked for every shortlisted name</li>
        <li>Social handles checked</li>
        <li>Preliminary trademark search completed</li>
        <li>Native-language checks done for target markets</li>
        <li>Shortlist tested with at least five real people</li>
        <li>If acquiring an existing domain: terms agreed in writing and escrow arranged</li>
      </ul>

      <h2 id="founder-questions">Questions founders ask</h2>
      <h3>Should the domain match the company name exactly?</h3>
      <p>
        Ideally yes. If the exact .com is taken, it is usually better to change the company name
        than to add a hyphen, a number or a different extension that people will forget. A domain
        that matches the name exactly keeps marketing, email and search simple.
      </p>
      <h3>Is a .com still necessary?</h3>
      <p>
        Not strictly, but .com is still what most people type by default. If you use another
        extension, be ready to state it every time and to protect the matching .com if it is
        available. The <Link href="/guides/choosing-a-domain-name-for-an-education-website">
        domain selection guide
        </Link>{" "}
        compares the options.
      </p>
      <h3>Are descriptive names better for SEO?</h3>
      <p>
        Search engines rank pages on content, links and intent rather than on keyword matches in
        the domain. A descriptive name can help a person understand you at a glance, but it will
        not substitute for useful content and a real reputation.
      </p>
      <h3>What if we outgrow the name?</h3>
      <p>
        You can rebrand, but it costs recognition and redirects. The cheaper insurance is the
        stretch test: choose a name broad enough for the next two years of the roadmap.
      </p>

      <p>
        Next reading:{" "}
        <Link href="/guides/language-learning-app-branding">language learning app branding</Link>{" "}
        and{" "}
        <Link href="/guides/choosing-a-domain-name-for-an-education-website">
          choosing a domain name for an education website
        </Link>
        .
      </p>
    </GuidePage>
  )
}
