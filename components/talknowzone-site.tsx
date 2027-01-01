import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowRight, ArrowUpRight, AudioLines, BookOpen, BrainCircuit, Check, Globe2, GraduationCap, Lightbulb, MessageCircle, MessagesSquare, MoveUpRight, Sparkles, Speech, WandSparkles } from "lucide-react"
import { EscrowTrust } from "@/components/escrow-trust"
import { JsonLd } from "@/components/json-ld"
import { HOME_FAQS } from "@/lib/faq"
import { INQUIRY_MAILTO, SITE } from "@/lib/site"
import { homeGraph } from "@/lib/structured-data"

const inquiry = INQUIRY_MAILTO

const useCases = [
  { icon: MessagesSquare, title: "Language learning", text: "Language education, vocabulary practice, pronunciation and conversation apps." },
  { icon: GraduationCap, title: "KidsTech & learning", text: "Interactive learning experiences, educational games and products for young learners." },
  { icon: BookOpen, title: "EdTech & e-learning", text: "Digital courses, online education platforms and interactive classroom tools." },
  { icon: BrainCircuit, title: "AI-powered education", text: "AI tutors, conversational learning assistants and personalized study tools." },
  { icon: Speech, title: "Communication apps", text: "Speaking practice, language exchange and tools that help people connect." },
  { icon: Sparkles, title: "Educational gaming", text: "Gamified learning, vocabulary challenges, quizzes and playful discovery." },
]

const advantages = [
  { icon: MessageCircle, title: "Memorable by nature", text: "A distinctive name that suggests conversation, learning and digital interaction." },
  { icon: BookOpen, title: "A natural fit for education", text: "Relevant to language learning, online courses and interactive educational products." },
  { icon: Globe2, title: "Ready for a global audience", text: "A .com address suited to an education or technology brand with international ambitions." },
  { icon: Lightbulb, title: "Room to grow", text: "Flexible enough to serve learners, families, educators and businesses." },
]

const resources = [
  { href: "/domain-profile", title: "Domain profile", text: "What the words talk, now and zone signal — and the honest limits of the name." },
  { href: "/applications", title: "Applications in depth", text: "Six detailed directions for a future product, from speaking practice to AI tutors." },
  { href: "/guides", title: "Naming guides", text: "Original guides on naming an EdTech startup, branding a language app and choosing a domain." },
  { href: "/glossary", title: "Glossary", text: "Plain definitions of EdTech and domain terms, from CEFR to EPP authorisation codes." },
  { href: "/about", title: "About the domain", text: "The entity description, target audiences and verified facts in one place." },
  { href: "/acquisition", title: "Acquisition process", text: "How an inquiry, due diligence and a domain transfer usually work." },
]

function BrandMark({ compact = false, dot = true }: { compact?: boolean; dot?: boolean }) {
  return <a href="#home" className="brand-mark" aria-label="Talknowzone home"><span className="brand-icon"><MessagesSquare size={19} strokeWidth={2.2} /></span>{!compact && <span>talknowzone{dot && <span className="brand-dot">.</span>}</span>}</a>
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div className="eyebrow"><span className="eyebrow-dot" />{children}</div>
}

function InquiryLink({ children, secondary = false, className = "" }: { children: React.ReactNode; secondary?: boolean; className?: string }) {
  return <a className={`cta ${secondary ? "cta-secondary" : "cta-primary"} ${className}`} href={inquiry}>{children}<ArrowUpRight size={17} /></a>
}

function Header() {
  return <header className="site-header"><div className="container nav-wrap"><BrandMark dot={false} /><nav className="desktop-nav" aria-label="Main navigation"><a href="#potential">The potential</a><a href="#buyers">For buyers</a><a href="#resources">Resources</a><a href="#faq">FAQ</a></nav><InquiryLink className="nav-cta">Make an inquiry</InquiryLink><a className="mobile-contact" href={inquiry} aria-label="Contact the domain owner"><ArrowUpRight size={20} /></a></div></header>
}

function Hero() {
  return <section id="home" className="hero"><div className="hero-grid" aria-hidden="true" /><div className="container hero-inner"><div className="hero-copy"><Eyebrow>Premium domain for sale</Eyebrow><h1>A world of learning<br /><span>starts with a name.</span></h1><p className="hero-lede">A memorable digital identity for the future of language learning, educational technology and interactive communication.</p><div className="hero-actions"><InquiryLink>Acquire this domain</InquiryLink><InquiryLink secondary>Make an offer</InquiryLink></div><EscrowTrust /><div className="hero-proof"><span className="proof-icon"><Check size={14} /></span><span>Talknowzone.com <i>·</i> offered for acquisition</span></div></div><div className="hero-art"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-label label-top"><span className="label-pip" /> language learning</div><div className="art-label label-bottom"><Globe2 size={15} /> made for a world of ideas</div><Image src="/talknowzone-learning-world.png" alt="A colorful connected learning world with speech and education-inspired forms" width={1024} height={682} priority className="learning-art" /><div className="float-note note-a"><MessagesSquare size={17} /><span>Say hello<br /><b>to what&apos;s next</b></span></div><div className="float-note note-b"><AudioLines size={18} /><span>Learn out loud</span></div></div></div><a href="#potential" className="scroll-cue"><span>Explore the opportunity</span><ArrowDown size={15} /></a></section>
}

function Potential() {
  return <section className="section potential" id="potential"><div className="container"><div className="section-heading"><div><Eyebrow>Built for what&apos;s next</Eyebrow><h2>One name.<br /><span>Many ways to learn.</span></h2></div><p>Talknowzone brings conversation and discovery together in a name built for the next generation of education and communication products.</p></div><div className="potential-grid">{useCases.map(({ icon: Icon, title, text }, index) => <article className="potential-card" key={title}><div className={`case-icon icon-tone-${index % 4}`}><Icon size={21} strokeWidth={1.8} /></div><h3>{title}</h3><p>{text}</p><ArrowUpRight className="card-arrow" size={17} aria-hidden="true" /></article>)}</div><p className="disclaimer"><span className="disclaimer-mark">i</span> These are potential applications of the domain. No products, company, customers or technology are included or implied.</p></div></section>
}

function WhyDomain() {
  return <section className="section why"><div className="container why-layout"><div className="why-intro"><Eyebrow>Why Talknowzone.com</Eyebrow><h2>More than a domain.<br /><span>A starting point.</span></h2><p>A brandable .com with room to shape a story across learning, language and technology.</p><InquiryLink secondary>Explore the opportunity</InquiryLink></div><div className="advantage-list">{advantages.map(({ icon: Icon, title, text }, index) => <article className="advantage" key={title}><span className="advantage-index">0{index + 1}</span><span className="advantage-icon"><Icon size={20} /></span><div><h3>{title}</h3><p>{text}</p></div><MoveUpRight size={17} className="advantage-arrow" /></article>)}</div></div></section>
}

function BuyerSection() {
  return <section className="buyer-section" id="buyers"><div className="container buyer-panel"><div className="buyer-orb" aria-hidden="true"><WandSparkles size={31} /></div><div className="buyer-content"><Eyebrow>For ambitious teams</Eyebrow><h2>Building the next generation<br className="desktop-break" /> of learning technology?</h2><p>Your next educational product deserves a name people can remember. Talknowzone.com offers a distinctive branding opportunity for businesses creating innovative language learning, communication and educational experiences.</p><div className="buyer-tags"><span>EdTech startups</span><span>Language platforms</span><span>AI learning</span><span>KidsTech</span><span>Education investors</span></div><InquiryLink>Explore acquisition opportunity</InquiryLink></div><div className="buyer-side-note"><span>Designed for possibility</span><span className="side-note-rule" /><span>EdTech <i>·</i> Language <i>·</i> Communication</span></div></div></section>
}

function FaqSection() {
  return <section className="section faq-section" id="faq"><div className="container faq-layout"><div className="faq-intro"><Eyebrow>Good to know</Eyebrow><h2>Questions,<br /><span>answered.</span></h2><p>Clear details for teams exploring a new name for their next idea.</p><Link className="text-link" href="/faq">Still curious? Read the full FAQ <ArrowRight size={16} /></Link></div><div className="faq-list">{HOME_FAQS.map(({ q, a }) => <details className="faq-item" key={q}><summary>{q}<span className="faq-plus" aria-hidden="true" /></summary><p>{a}</p></details>)}</div></div></section>
}

function Resources() {
  return <section className="section resources" id="resources"><div className="container"><div className="section-heading"><div><Eyebrow>Go deeper</Eyebrow><h2>Naming notes for<br /><span>education builders.</span></h2></div><p>Background reading on EdTech naming, language app branding and domain acquisition — written to help you judge any name, including this one.</p></div><div className="potential-grid">{resources.map((item) => <Link className="info-card" href={item.href} key={item.href}><h3>{item.title}</h3><p>{item.text}</p><span className="info-card-link">Read more <ArrowUpRight size={14} aria-hidden="true" /></span></Link>)}</div></div></section>
}

function Acquisition() {
  return <section className="acquisition" id="acquire"><div className="container acquisition-inner"><div className="acquisition-copy"><Eyebrow>Talknowzone.com</Eyebrow><h2>Own a name for<br />what&apos;s next.</h2><p>Interested in a memorable domain for your next EdTech, language learning or educational technology business? Start a direct conversation with the owner.</p><div className="acquisition-actions"><InquiryLink>Start an acquisition inquiry</InquiryLink><a className="email-link" href={inquiry}>{SITE.email} <ArrowUpRight size={14} /></a></div><EscrowTrust /></div><div className="acquisition-seal"><div className="seal-ring"><span>ONE GOOD NAME</span><MessagesSquare size={32} /><span>ENDLESS POSSIBILITIES</span></div></div></div></section>
}

function Footer() {
  return <footer className="site-footer"><div className="container footer-main"><BrandMark /><p>A premium domain opportunity for the future of learning and communication.</p><div className="footer-contact"><span>Domain acquisition inquiries</span><a href={inquiry}>{SITE.email} <ArrowUpRight size={14} /></a></div></div><nav className="container footer-nav" aria-label="Explore Talknowzone.com"><Link href="/about">About the domain</Link><Link href="/domain-profile">Domain profile</Link><Link href="/applications">Applications</Link><Link href="/guides">Guides</Link><Link href="/glossary">Glossary</Link><Link href="/faq">FAQ</Link><Link href="/acquisition">Acquisition</Link></nav><div className="container footer-bottom"><span>© {new Date().getFullYear()} Talknowzone.com</span><span>Offered for acquisition by the domain owner.</span><a href="#home">Back to top ↑</a></div></footer>
}

export default function TalknowzoneSite() {
  return <><JsonLd data={homeGraph()} /><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main"><Hero /><Potential /><WhyDomain /><BuyerSection /><FaqSection /><Resources /><Acquisition /></main><Footer /></>
}
