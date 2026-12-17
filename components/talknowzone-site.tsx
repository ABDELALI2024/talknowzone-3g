import Image from "next/image"
import { ArrowDown, ArrowRight, ArrowUpRight, AudioLines, BookOpen, BrainCircuit, Check, Globe2, GraduationCap, Lightbulb, Menu, MessageCircle, MessagesSquare, MoveUpRight, Sparkles, Speech, WandSparkles } from "lucide-react"

const inquiry = "mailto:abdelali.domains@gmail.com?subject=Talknowzone.com%20Acquisition%20Inquiry&body=Hello%2C%0A%0AI%20am%20interested%20in%20acquiring%20Talknowzone.com.%0A%0APlease%20provide%20further%20information%20about%20its%20availability%20and%20acquisition%20terms.%0A%0ABest%20regards%2C"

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

const faqs = [
  { q: "What is Talknowzone.com?", a: "Talknowzone.com is a .com domain name offered for acquisition, with potential applications in language learning, educational technology, digital communication and interactive education." },
  { q: "Who could benefit from Talknowzone.com?", a: "EdTech startups, language learning companies, educational gaming businesses, online learning platforms and AI-powered education companies may find the name relevant to their brand." },
  { q: "Is Talknowzone.com suitable for a language learning app?", a: "The name has a natural connection to conversation, communication and language learning, making it a potential brand for language education applications." },
  { q: "Could Talknowzone.com be used for children's educational products?", a: "It could be considered for interactive learning applications, educational games and children's digital education platforms." },
  { q: "Is Talknowzone.com available for purchase?", a: "The domain is offered for sale. Contact the owner directly to confirm current availability and acquisition terms." },
  { q: "How can I acquire Talknowzone.com?", a: "Contact the domain owner at abdelali.domains@gmail.com to discuss a potential acquisition, terms and the transfer process." },
]

function BrandMark({ compact = false }: { compact?: boolean }) {
  return <a href="#home" className="brand-mark" aria-label="Talknowzone home"><span className="brand-icon"><MessagesSquare size={19} strokeWidth={2.2} /></span>{!compact && <span>talknowzone<span className="brand-dot">.</span></span>}</a>
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div className="eyebrow"><span className="eyebrow-dot" />{children}</div>
}

function InquiryLink({ children, secondary = false, className = "" }: { children: React.ReactNode; secondary?: boolean; className?: string }) {
  return <a className={`cta ${secondary ? "cta-secondary" : "cta-primary"} ${className}`} href={inquiry}>{children}<ArrowUpRight size={17} /></a>
}

function Header() {
  return <header className="site-header"><div className="container nav-wrap"><BrandMark /><nav className="desktop-nav" aria-label="Main navigation"><a href="#potential">The potential</a><a href="#buyers">For buyers</a><a href="#faq">FAQ</a></nav><InquiryLink className="nav-cta">Make an inquiry</InquiryLink><a className="mobile-contact" href={inquiry} aria-label="Contact the domain owner"><ArrowUpRight size={20} /></a></div></header>
}

function Hero() {
  return <section id="home" className="hero"><div className="hero-grid" aria-hidden="true" /><div className="container hero-inner"><div className="hero-copy"><Eyebrow>Premium domain for sale</Eyebrow><h1>A world of learning<br /><span>starts with a name.</span></h1><p className="hero-lede">A memorable digital identity for the future of language learning, educational technology and interactive communication.</p><div className="hero-actions"><InquiryLink>Acquire this domain</InquiryLink><InquiryLink secondary>Make an offer</InquiryLink></div><div className="hero-proof"><span className="proof-icon"><Check size={14} /></span><span>Talknowzone.com <i>·</i> offered for acquisition</span></div></div><div className="hero-art"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-label label-top"><span className="label-pip" /> language learning</div><div className="art-label label-bottom"><Globe2 size={15} /> made for a world of ideas</div><Image src="/talknowzone-learning-world.png" alt="A colorful connected learning world with speech and education-inspired forms" width={1024} height={682} priority className="learning-art" /><div className="float-note note-a"><MessagesSquare size={17} /><span>Say hello<br /><b>to what&apos;s next</b></span></div><div className="float-note note-b"><AudioLines size={18} /><span>Learn out loud</span></div></div></div><a href="#potential" className="scroll-cue"><span>Explore the opportunity</span><ArrowDown size={15} /></a></section>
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
  return <section className="section faq-section" id="faq"><div className="container faq-layout"><div className="faq-intro"><Eyebrow>Good to know</Eyebrow><h2>Questions,<br /><span>answered.</span></h2><p>Clear details for teams exploring a new name for their next idea.</p><a className="text-link" href={inquiry}>Still curious? Contact the owner <ArrowRight size={16} /></a></div><div className="faq-list">{faqs.map(({ q, a }) => <details className="faq-item" key={q}><summary>{q}<span className="faq-plus" aria-hidden="true" /></summary><p>{a}</p></details>)}</div></div></section>
}

function Acquisition() {
  return <section className="acquisition" id="acquire"><div className="container acquisition-inner"><div className="acquisition-copy"><Eyebrow>Talknowzone.com</Eyebrow><h2>Own a name for<br />what&apos;s next.</h2><p>Interested in a memorable domain for your next EdTech, language learning or educational technology business? Start a direct conversation with the owner.</p><div className="acquisition-actions"><InquiryLink>Start an acquisition inquiry</InquiryLink><a className="email-link" href="mailto:abdelali.domains@gmail.com">abdelali.domains@gmail.com <ArrowUpRight size={14} /></a></div></div><div className="acquisition-seal"><div className="seal-ring"><span>ONE GOOD NAME</span><MessagesSquare size={32} /><span>ENDLESS POSSIBILITIES</span></div></div></div></section>
}

function Footer() {
  return <footer className="site-footer"><div className="container footer-main"><BrandMark /><p>A premium domain opportunity for the future of learning and communication.</p><div className="footer-contact"><span>Domain acquisition inquiries</span><a href="mailto:abdelali.domains@gmail.com">abdelali.domains@gmail.com <ArrowUpRight size={14} /></a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Talknowzone.com</span><span>Offered for acquisition by the domain owner.</span><a href="#home">Back to top ↑</a></div></footer>
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": "https://talknowzone.com/#website", url: "https://talknowzone.com/", name: "Talknowzone.com", description: "Talknowzone.com is a .com domain offered for acquisition, with potential in education and communication technology." },
    { "@type": "WebPage", "@id": "https://talknowzone.com/#webpage", url: "https://talknowzone.com/", name: "Talknowzone.com – Premium EdTech & Language Learning Domain for Sale", isPartOf: { "@id": "https://talknowzone.com/#website" }, about: { "@type": "Thing", name: "Talknowzone.com domain acquisition opportunity" }, inLanguage: "en" },
    { "@type": "FAQPage", mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ],
}

export default function TalknowzoneSite() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} /><Header /><main><Hero /><Potential /><WhyDomain /><BuyerSection /><FaqSection /><Acquisition /></main><Footer /></>
}
