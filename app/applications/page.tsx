import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  GraduationCap,
  MessagesSquare,
  Sparkles,
  Speech,
  type LucideIcon,
} from "lucide-react"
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
import { APPLICATIONS } from "@/lib/site"
import { applicationsGraph } from "@/lib/structured-data"

const title = "Potential Applications for Talknowzone.com"
const description =
  "How Talknowzone.com could be used: language learning apps, children’s education, e-learning platforms, AI tutors, communication tools and educational games. Possibilities only — no existing products."

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/applications",
  keywords: [
    "Talknowzone.com applications",
    "language learning app name",
    "EdTech domain use cases",
    "AI tutor domain name",
    "KidsTech domain",
    "educational game domain",
  ],
})

const ICONS: Record<string, LucideIcon> = {
  "language-learning": MessagesSquare,
  kidstech: GraduationCap,
  elearning: BookOpen,
  "ai-education": BrainCircuit,
  communication: Speech,
  "educational-gaming": Sparkles,
}

const DETAILS: Record<
  string,
  { body: string; fit: string; positioning: string; ideas: string[] }
> = {
  "language-learning": {
    body: "A language learning product built on Talknowzone.com could be organised around speaking: short daily conversation drills, pronunciation feedback, vocabulary in context and live or AI-guided practice. The name puts the act of talking first, which is where many learners feel the most resistance — and where progress becomes visible fastest.",
    fit: "“Talk” names the activity, “now” speaks to busy learners who want to practise today rather than someday, and “zone” gives the product a place to live: a practice zone, a level zone, a conversation zone.",
    positioning: "Talknowzone — start speaking from day one.",
    ideas: [
      "Conversation drills with instant feedback",
      "Pronunciation and speaking practice",
      "Vocabulary sets tied to real conversations",
      "Live or AI conversation partners",
      "Level-based learning paths",
    ],
  },
  kidstech: {
    body: "For a children’s product, Talknowzone.com reads as friendly and safe: a “zone” is a bounded place, which is close to what parents look for in a digital learning environment. The name could front a speaking and reading club, a vocabulary game or a classroom companion for early learners.",
    fit: "Short words, a playful rhythm and no technical vocabulary make the name easy for children to say and easy for parents to recall when recommending it to another family.",
    positioning: "A place for young learners to talk, read and grow.",
    ideas: [
      "Speaking and reading practice",
      "Vocabulary and phonics games",
      "Parent-facing progress updates",
      "Classroom companion tools for teachers",
    ],
  },
  elearning: {
    body: "An e-learning or tutoring platform could use the name for live classes, conversation-based courses, corporate language training or a marketplace of tutors. “Talk” signals human interaction, which separates a live or tutored product from a passive video library.",
    fit: "The name also stretches beyond one subject: a platform can begin with languages and add communication skills, presentation coaching or exam preparation without changing its name.",
    positioning: "Live learning, in conversation.",
    ideas: [
      "Live classes and conversation clubs",
      "Tutor marketplaces and scheduling",
      "Corporate language and communication training",
      "Courses with a spoken component",
    ],
  },
  "ai-education": {
    body: "AI tutors rarely feel like a traditional classroom; they feel like a conversation. Talknowzone.com fits an AI speaking coach that listens, corrects and responds in real time, or a study assistant that turns a learner’s questions into short spoken explanations.",
    fit: "“Talk” describes the interface, “now” describes the responsiveness people expect from a good AI product, and “zone” gives the experience a name: a place to practise with something that answers.",
    positioning: "Your AI speaking partner — ready now.",
    ideas: [
      "AI conversation practice with instant correction",
      "Voice-based study assistants",
      "Personalised speaking drills",
      "Feedback on pronunciation and fluency",
    ],
  },
  communication: {
    body: "A language exchange, speaking club or voice-first social product could be built on the name. The “zone” becomes the shared space where people meet, and “talk” is the only thing they need to do there.",
    fit: "The name is neutral enough to cover both paid learning products and community-led exchange, and it sounds natural when read aloud in a podcast or a personal recommendation.",
    positioning: "Meet, talk and learn together.",
    ideas: [
      "Language exchange matching",
      "Weekly speaking clubs and voice rooms",
      "Conversation prompts by level or topic",
      "Community events and challenges",
    ],
  },
  "educational-gaming": {
    body: "Gamified learning products — vocabulary challenges, quiz battles, speaking adventures — need a name that feels light and playful. Talknowzone has the rhythm of a game world (“zone”) while keeping the learning purpose (“talk”) visible.",
    fit: "It gives designers a ready-made vocabulary for levels and areas: the Practice Zone, the Challenge Zone, the Conversation Zone.",
    positioning: "Play your way into a new language.",
    ideas: [
      "Timed vocabulary challenges",
      "Speaking quests and role-play",
      "Leaderboards for classes or friends",
      "Story-driven dialogue games",
    ],
  },
}

const graph = applicationsGraph()

export default function ApplicationsPage() {
  return (
    <>
      <JsonLd data={graph} />
      <SiteHeader currentPath="/applications" />
      <main id="main">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Applications" }]} />
        <PageHero
          eyebrow="Applications"
          title="One name. Many ways to learn."
          lede="Talknowzone.com is positioned for products built around conversation, practice and learning. Everything below describes potential applications of the domain name — none of it is an existing product, company or service offered here."
        />

        <div className="page-body">
          <div className="container">
            <AnswerBox question="What could Talknowzone.com be used for?">
              The domain could serve a language learning app, a children’s speaking or reading
              product, an e-learning or tutoring platform, an AI conversation tutor, a language
              exchange community or an educational game. These are possible directions for a future
              brand, not products that currently exist.
            </AnswerBox>

            {APPLICATIONS.map((application) => {
              const Icon = ICONS[application.id]
              const detail = DETAILS[application.id]
              if (!Icon || !detail) return null

              return (
                <section
                  className="page-block app-block"
                  id={application.id}
                  key={application.id}
                  aria-labelledby={`${application.id}-title`}
                  style={{ scrollMarginTop: "24px" }}
                >
                  <div className="eyebrow" style={{ marginBottom: "10px" }}>
                    <span className="eyebrow-dot" />
                    Potential application
                  </div>
                  <h2 id={`${application.id}-title`}>
                    <Icon
                      size={22}
                      strokeWidth={1.9}
                      aria-hidden="true"
                      style={{ display: "inline-block", marginRight: "10px", verticalAlign: "-2px", color: "var(--blue)" }}
                    />
                    {application.title}
                  </h2>
                  <p>{detail.body}</p>
                  <p>
                    <strong>Why the name fits.</strong> {detail.fit}
                  </p>
                  <p>
                    <strong>Example positioning line:</strong> “{detail.positioning}”
                  </p>
                  <p>
                    <strong>What the product could include:</strong>
                  </p>
                  <ul>
                    {detail.ideas.map((idea) => (
                      <li key={idea}>{idea}</li>
                    ))}
                  </ul>
                </section>
              )
            })}

            <section className="page-block" aria-labelledby="adjacent">
              <h2 id="adjacent">Adjacent directions worth considering</h2>
              <p>
                The name is not limited to the six categories above. These neighbouring ideas use the
                same vocabulary in slightly different ways.
              </p>
              <ul>
                <li>
                  <strong>Tutoring and coaching marketplaces.</strong> One-to-one speaking or subject
                  tutoring, where the promise is a real conversation with an expert.
                </li>
                <li>
                  <strong>Corporate language and communication training.</strong> “Talk” covers
                  meeting practice, presentation skills and workplace communication as well as
                  foreign languages.
                </li>
                <li>
                  <strong>Short educational talks and audio lessons.</strong> “Talk” works as a noun,
                  leaving room for recorded conversations, explainers and micro-lessons.
                </li>
                <li>
                  <strong>Study-abroad and immersion preparation.</strong> Conversation confidence
                  before travel, study or work in a new language.
                </li>
              </ul>

              <NoteBox title="What these ideas are not">
                They are possibilities, not products. No company, team, customers, revenue,
                technology or trademark rights are included or implied with the domain. For a candid
                assessment of the name itself, read the{" "}
                <Link href="/domain-profile">domain profile</Link>.
              </NoteBox>
            </section>

            <section className="page-block" aria-labelledby="next">
              <h2 id="next">Evaluate the name for your idea</h2>
              <p>
                If one of these directions matches what you are building, the next steps are a look
                at the <Link href="/domain-profile">domain profile</Link>, the{" "}
                <Link href="/guides">naming guides</Link> and the{" "}
                <Link href="/acquisition">acquisition process</Link>.
              </p>
              <p>
                <Link className="cta cta-primary" href="/acquisition">
                  Explore acquisition <ArrowUpRight size={17} />
                </Link>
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
