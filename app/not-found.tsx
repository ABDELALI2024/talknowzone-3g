import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SiteFooter, SiteHeader } from "@/components/site-chrome"

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="page-hero">
          <div className="hero-grid" aria-hidden="true" />
          <div className="container">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              Page not found
            </div>
            <h1>That page isn’t here.</h1>
            <p className="page-lede">
              The address may have changed, or it was never part of this site. These pages cover
              everything about the Talknowzone.com domain opportunity.
            </p>
            <p className="page-meta">
              <Link className="cta cta-primary" href="/">
                Back to home <ArrowUpRight size={17} />
              </Link>
            </p>
          </div>
        </section>
        <div className="page-body">
          <div className="container page-block">
            <ul className="link-list">
              <li>
                <Link href="/about">
                  About the domain <ArrowUpRight size={15} />
                </Link>
              </li>
              <li>
                <Link href="/domain-profile">
                  Domain profile <ArrowUpRight size={15} />
                </Link>
              </li>
              <li>
                <Link href="/applications">
                  Potential applications <ArrowUpRight size={15} />
                </Link>
              </li>
              <li>
                <Link href="/guides">
                  Naming guides <ArrowUpRight size={15} />
                </Link>
              </li>
              <li>
                <Link href="/faq">
                  FAQ <ArrowUpRight size={15} />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
