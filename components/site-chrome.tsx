import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowUpRight, Info, Menu, MessagesSquare } from "lucide-react"
import { EscrowTrust } from "@/components/escrow-trust"
import { INQUIRY_MAILTO, SITE } from "@/lib/site"

const PRIMARY_NAV = [
  { href: "/about", label: "About" },
  { href: "/domain-profile", label: "Domain profile" },
  { href: "/applications", label: "Applications" },
  { href: "/guides", label: "Guides" },
  { href: "/faq", label: "FAQ" },
]

const MOBILE_NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About the domain" },
  { href: "/domain-profile", label: "Domain profile" },
  { href: "/applications", label: "Applications" },
  { href: "/guides", label: "Guides" },
  { href: "/glossary", label: "Glossary" },
  { href: "/faq", label: "FAQ" },
  { href: "/acquisition", label: "Acquisition" },
]

export function BrandMark({ dot = true }: { dot?: boolean }) {
  return (
    <Link href="/" className="brand-mark" aria-label="Talknowzone home">
      <span className="brand-icon">
        <MessagesSquare size={19} strokeWidth={2.2} />
      </span>
      <span>
        talknowzone{dot && <span className="brand-dot">.</span>}
      </span>
    </Link>
  )
}

export function SiteHeader({ currentPath }: { currentPath?: string }) {
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <BrandMark dot={false} />
        <nav className="desktop-nav inner-nav" aria-label="Main navigation">
          {PRIMARY_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={currentPath === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a className="cta cta-primary nav-cta inner-cta" href={INQUIRY_MAILTO}>
          Make an inquiry <ArrowUpRight size={15} />
        </a>
        <details className="mobile-menu">
          <summary aria-label="Open navigation menu">
            <Menu size={19} />
          </summary>
          <nav className="mobile-menu-panel" aria-label="Mobile navigation">
            {MOBILE_NAV.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
            <a className="mobile-menu-cta" href={INQUIRY_MAILTO}>
              Make an inquiry
            </a>
          </nav>
        </details>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <BrandMark />
          <p>A premium domain opportunity for the future of learning and communication.</p>
        </div>
        <nav className="footer-col" aria-label="The domain">
          <h2>The domain</h2>
          <ul>
            <li>
              <Link href="/about">About the domain</Link>
            </li>
            <li>
              <Link href="/domain-profile">Domain profile</Link>
            </li>
            <li>
              <Link href="/applications">Applications</Link>
            </li>
            <li>
              <Link href="/acquisition">Acquisition process</Link>
            </li>
          </ul>
        </nav>
        <nav className="footer-col" aria-label="Learn">
          <h2>Learn</h2>
          <ul>
            <li>
              <Link href="/guides">Naming guides</Link>
            </li>
            <li>
              <Link href="/glossary">Glossary</Link>
            </li>
            <li>
              <Link href="/faq">FAQ</Link>
            </li>
          </ul>
        </nav>
        <div className="footer-col">
          <h2>Contact</h2>
          <ul>
            <li>
              <span className="footer-note">Domain acquisition inquiries</span>
            </li>
            <li>
              <a className="footer-email" href={INQUIRY_MAILTO}>
                {SITE.email} <ArrowUpRight size={13} />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom footer-bottom-inner">
        <span>© {new Date().getFullYear()} Talknowzone.com</span>
        <span>Offered for acquisition by the domain owner.</span>
        <Link href="/">Back to home</Link>
      </div>
    </footer>
  )
}

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <div className="container">
        <ol>
          {items.map((item, index) => (
            <li key={item.name}>
              {item.href && index < items.length - 1 ? (
                <Link href={item.href}>{item.name}</Link>
              ) : (
                <span aria-current="page">{item.name}</span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  )
}

export function PageHero({
  eyebrow,
  title,
  lede,
  meta,
}: {
  eyebrow: string
  title: ReactNode
  lede: ReactNode
  meta?: ReactNode
}) {
  return (
    <section className="page-hero">
      <div className="hero-grid" aria-hidden="true" />
      <div className="container">
        <div className="eyebrow">
          <span className="eyebrow-dot" />
          {eyebrow}
        </div>
        <h1>{title}</h1>
        <p className="page-lede">{lede}</p>
        {meta ? <div className="page-meta">{meta}</div> : null}
      </div>
    </section>
  )
}

export function AnswerBox({ question, children }: { question: string; children: ReactNode }) {
  return (
    <section className="answer-box" aria-label="Short answer">
      <div className="eyebrow">
        <span className="eyebrow-dot" />
        Short answer
      </div>
      <h2 className="answer-box-question">{question}</h2>
      <p>{children}</p>
    </section>
  )
}

export function NoteBox({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <aside className="note-box">
      <Info size={18} aria-hidden="true" />
      <div>
        {title ? <strong>{title}</strong> : null}
        <p>{children}</p>
      </div>
    </aside>
  )
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq-list">
      {items.map(({ q, a }) => (
        <details className="faq-item" key={q}>
          <summary>
            {q}
            <span className="faq-plus" aria-hidden="true" />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  )
}

export function ArticleLayout({
  toc,
  children,
}: {
  toc: { id: string; label: string }[]
  children: ReactNode
}) {
  return (
    <div className="article-layout">
      <aside className="article-aside">
        <nav className="toc" aria-label="On this page">
          <p className="toc-title">On this page</p>
          <ol>
            {toc.map((item, index) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>
                  <span className="toc-num">{String(index + 1).padStart(2, "0")}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </aside>
      <article className="prose">{children}</article>
    </div>
  )
}

export function CtaBand({
  eyebrow = "Talknowzone.com",
  title = "Own a name for what's next.",
  text = "Interested in a memorable domain for your next EdTech, language learning or educational technology business? Start a direct conversation with the owner.",
}: {
  eyebrow?: string
  title?: string
  text?: string
}) {
  return (
    <section className="acquisition" id="acquire">
      <div className="container acquisition-inner">
        <div className="acquisition-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            {eyebrow}
          </div>
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="acquisition-actions">
            <a className="cta cta-primary" href={INQUIRY_MAILTO}>
              Start an acquisition inquiry <ArrowUpRight size={17} />
            </a>
            <a className="email-link" href={INQUIRY_MAILTO}>
              {SITE.email} <ArrowUpRight size={14} />
            </a>
          </div>
          <EscrowTrust />
        </div>
        <div className="acquisition-seal" aria-hidden="true">
          <div className="seal-ring">
            <span>ONE GOOD NAME</span>
            <MessagesSquare size={32} />
            <span>ENDLESS POSSIBILITIES</span>
          </div>
        </div>
      </div>
    </section>
  )
}
