# AI Search Visibility & Entity Authority Plan — Talknowzone.com

This document is the internal companion to the on-site AI Search Optimization
(AISO/GEO/AEO) work. It covers the source of truth for brand facts, the semantic
architecture, a monitoring framework with empty data fields, and an external
authority plan. Nothing in this file claims metrics, rankings, listings or
citations that have not actually been observed or published.

---

## 1. Source of truth

All on-site brand information is generated from three files so the homepage,
inner pages, metadata, structured data, sitemap and `llms.txt` stay consistent:

| File | What it controls |
| --- | --- |
| `lib/site.ts` | Brand name, domain, URL, contact email, industry, audiences, verified facts, "not included" list, applications, core topics, `lastUpdated` date |
| `lib/faq.ts` | Homepage FAQ (also used for `FAQPage` JSON-LD) and the full grouped FAQ |
| `lib/guides.ts` | Guide registry: titles, descriptions, keywords, dates, table-of-contents anchors |

Supporting layers:

- `lib/seo.ts` — per-page `Metadata` (canonical, Open Graph, Twitter, keywords).
- `lib/structured-data.ts` — JSON-LD builders (`WebSite`, `WebPage`/`AboutPage`/`CollectionPage`/`FAQPage`, `Brand`, `Product` + `Offer`, `BreadcrumbList`, `Article`, `ItemList`, `DefinedTermSet`).
- `components/site-chrome.tsx` — shared header, footer, breadcrumbs, answer box, FAQ list, article layout, CTA band.
- `app/robots.ts`, `app/sitemap.ts`, `app/llms.txt/route.ts`, `app/llms-full.txt/route.ts` — machine-readable files generated from the same data.

### How to update brand facts

1. Edit the value in `lib/site.ts` (or `lib/faq.ts`, `lib/guides.ts`).
2. Update `SITE.lastUpdated` (ISO date) when visible facts or guides change.
3. Keep the same wording in FAQ answers, JSON-LD and `llms.txt` — do not
   maintain a second copy of brand facts in page files.
4. Re-run the validation steps in section 6.

### Disclosure rule

The site is a domain-sale listing. Every page that mentions a use case must keep
the wording "potential applications" / "possibilities, not existing products".
Do not add claims about revenue, customers, traffic, appraisals, rankings,
awards, social profiles, trademarks or third-party endorsements unless they are
verified and recorded here first.

---

## 2. Semantic architecture and query map

**Entity:** Talknowzone.com — a .com domain name offered for acquisition,
positioned for education technology and language learning.

**Pillar page:** `/` (the domain opportunity) with `/domain-profile` as the
detailed entity profile.

**Supporting clusters:**

| Cluster | Pages | Primary intent |
| --- | --- | --- |
| Domain entity | `/about`, `/domain-profile`, `/faq`, `/llms.txt`, `/llms-full.txt` | "What is Talknowzone.com?", "What does talknowzone mean?", "Is it for sale?" |
| Commercial / acquisition | `/acquisition`, `/` | "How to acquire Talknowzone.com", "domain escrow", "buy .com from owner" |
| Applications | `/applications` | "What could Talknowzone.com be used for?", "language app domain name" |
| EdTech naming | `/guides/how-to-name-an-edtech-startup` | "How to name an EdTech startup" |
| Language app branding | `/guides/language-learning-app-branding` | "How to name a language learning app" |
| Domain selection | `/guides/choosing-a-domain-name-for-an-education-website` | "How to choose a domain name for an education website" |
| Terminology | `/glossary` | "What is an LMS / AI tutor / CEFR / EPP code / UDRP?" |

**Representative natural-language prompts the content is designed to answer:**

- "What is Talknowzone.com and is it available?"
- "What does the name Talknowzone mean?"
- "What industry is talknowzone.com suited to?"
- "What are the potential uses of talknowzone.com?"
- "Talknowzone.com vs other domain names for an EdTech startup" (comparison content lives in `/guides/how-to-name-an-edtech-startup`)
- "How do I name a language learning app?"
- "How do I choose a .com domain for an education website?"

Keep queries conversational and avoid keyword stuffing; the pages are written to
answer questions, not to repeat terms.

---

## 3. On-site implementation summary

| Area | Implementation |
| --- | --- |
| Metadata | Unique title, description, canonical, Open Graph and Twitter tags per page via `lib/seo.ts`. Homepage title/description preserved. |
| Structured data | Single JSON-LD `@graph` per page with stable `@id`s: `#brand`, `#owner`, `#domain`, `#website`, `#webpage` per URL, `#breadcrumb`, `#article`, `#faq`, `#termset`. No `Organization`, reviews, ratings, `sameAs` or prices — none exist. `Product` + `Offer` model the domain as an asset offered for private sale; no price/availability is asserted because none is published. |
| FAQ | Visible Q&A on `/` and `/faq`, `/acquisition`; `FAQPage` markup matches visible content only. |
| Internal linking | Homepage resources section + footer nav link to all pages; every inner page links to related pages and the acquisition CTA. Breadcrumbs on all inner pages. |
| Crawlability | Server-rendered HTML; all key content is in the initial HTML (FAQ uses `<details>` so answers are present without JavaScript). `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt` are generated routes. |
| Performance / stability | Static rendering, one image with `priority`, minimal client JS (`<details>` based menus, no client components). |
| Headers | `next.config.mjs` adds `nosniff`, `Referrer-Policy`, HSTS, `Permissions-Policy` and a report-only CSP baseline. |
| Accessibility | Skip link, breadcrumb `nav` labels, `aria-current`, labelled sections, table headers, visible focusable controls. |

---

## 4. AI visibility monitoring framework

Use the placeholders below to record real observations over time. **Do not enter
estimated or invented figures**; leave a field empty until a tool reports it.

### 4.1 Tools to connect (manual, one-time)

| Tool | Action | Status |
| --- | --- | --- |
| Google Search Console | Verify `talknowzone.com` (DNS or HTML), submit `sitemap.xml`, request indexing for `/`, `/about`, `/domain-profile`, `/acquisition` | Not yet done |
| Bing Webmaster Tools | Verify domain, submit sitemap | Not yet done |
| Google Analytics 4 (optional) | Add measurement ID if desired; `@vercel/analytics` already ships for page-level traffic | Not yet done |
| Schema validation | Run key pages through Google Rich Results Test and validator.schema.org after deploy | Not yet done |

### 4.2 KPI dashboard (fill from real tool data)

| Metric | Source | Baseline | 30 days | 90 days | Notes |
| --- | --- | --- | --- | --- | --- |
| Pages indexed | GSC → Indexing | | | | |
| Branded impressions ("talknowzone") | GSC → Performance | | | | |
| Non-branded impressions (EdTech / domain queries) | GSC → Performance | | | | |
| Organic clicks | GSC / GA4 | | | | |
| Referrals from AI platforms (`chatgpt.com`, `perplexity.ai`, `copilot.microsoft.com`, `gemini.google.com`, `claude.ai`) | GA4 → Traffic acquisition (referral) | | | | Create a channel group for these referrers |
| Direct traffic | GA4 / Vercel Analytics | | | | |
| Acquisition inquiries received (`mailto:` clicks / replies) | Email inbox | | | | |
| Verified third-party mentions / listings | Manual log (4.4) | | | | |

### 4.3 Manual AI answer checks

Run these prompts monthly on each platform that has web access: ChatGPT Search,
Google Gemini (AI Overviews / Gemini), Perplexity, Microsoft Copilot, Claude
with web search. Use a fresh session, avoid personalisation where possible, and
record the exact prompt and date. Results are observational, not a guarantee.

**Prompts:**

1. "What is Talknowzone.com?"
2. "Is Talknowzone.com for sale, and who owns it?"
3. "What does the name Talknowzone mean?"
4. "What industry or kind of business is Talknowzone.com suited to?"
5. "What could Talknowzone.com be used for?"
6. "How do I acquire Talknowzone.com?"
7. "How do I name an EdTech startup?" (check whether the guide is surfaced or cited)
8. "What's a good domain name for a language learning app?" (recommendation context)
9. "How do I choose a domain name for an education website?" (check guide visibility)

**Log template:**

| Date | Platform | Prompt # | Brand recognised correctly? | Industry correct? | Mentioned in answer? | URL cited correctly? | Notes / error observed |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |

**How to respond to findings:**

- Brand confused with an unrelated company → check `Brand`/`Product` descriptions and FAQ answers for ambiguity; update once.
- Wrong status (e.g. "operating company") → strengthen the "not included" statements in `lib/site.ts` and `/about`.
- Not mentioned for recommendation prompts → that is expected for a single domain listing; build genuine references (section 5) and keep content useful. Never fabricate citations, reviews, endorsements or listings, and never guarantee a recommendation.
- URL cited incorrectly → confirm canonical URLs and that the page answers the question directly in the first paragraph / answer box.

### 4.4 Third-party mention log

| Date observed | Source | URL | What was claimed | Accurate? (Y/N) | Correction requested |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

---

## 5. External authority & digital PR plan (not yet pursued)

All items below are **opportunities only**. Do not state that a listing, article
or mention exists until it has actually been published or verified. Where a
platform or publication is named, confirm its current guidelines and fees first.

| Category | Representative options | Contribution / listing type | Status |
| --- | --- | --- | --- |
| Domain marketplaces / aftermarket | Established marketplaces such as Afternic, Sedo, DAN.com or a broker listing | Optional paid for-sale listing alongside this site; keep status, price signal and contact consistent with `lib/site.ts` | Not listed yet |
| Domain investor communities | NamePros, domain communities on Reddit / Indie Hackers | Genuine discussion or for-sale post that follows each community's rules; answer questions honestly | Not contacted |
| EdTech publications | Specialist education technology outlets (e.g. EdSurge, eSchool News, EdTech Magazine, Getting Smart) | Pitched guest article on a naming or branding topic, disclosing the domain ownership; no payment for links | Not contacted |
| Startup / founder education resources | Founder communities, accelerators' resource pages, university entrepreneurship newsletters | Offer a free practical article or checklist on EdTech naming | Not contacted |
| Podcasts | Education technology and founder podcasts | Pitch a short segment on "how to name an education company"; disclose ownership | Not contacted |
| Naming / branding blogs and communities | Branding publications, design community features | Submit the naming framework as a contributed article | Not contacted |
| Professional associations | Education technology associations relevant to target buyers | Only if membership is legitimate; no spam outreach | Not contacted |
| Press | N/A until there is real news (e.g. a completed sale or a notable milestone) | No press release without a genuine event | Not applicable |

**Guardrails:** no paid link schemes, no fake reviews, no automated directory
spam, no fabricated partnerships or client logos, no invented press mentions.
When a listing is published, add it to the log in 4.4 and, if the platform is a
verified official profile, add it to `sameAs` in `lib/structured-data.ts`.

---

## 6. Post-deploy verification checklist

- [ ] `https://talknowzone.com/robots.txt` returns the crawler rules and sitemap URL.
- [ ] `https://talknowzone.com/sitemap.xml` lists all 11 pages with 200 responses.
- [ ] `https://talknowzone.com/llms.txt` and `/llms-full.txt` return `text/plain`.
- [ ] Every page has one `<h1>`, a unique title, meta description and self-referencing canonical.
- [ ] JSON-LD validates on Google Rich Results Test and validator.schema.org (note: `Product` shows a non-critical missing-price warning because no price is published — do not invent one).
- [ ] Structured data `@id`s resolve within each page graph; `FAQPage.mainEntity` matches visible Q&A.
- [ ] Open Graph / Twitter images load (`/talknowzone-learning-world.png`).
- [ ] `X-Content-Type-Options`, `Referrer-Policy`, HSTS, `Permissions-Policy` and report-only CSP are present on the production deployment.
- [ ] Sitemap submitted in Google Search Console and Bing Webmaster Tools.
- [ ] 404 page returns HTTP 404 and links to key pages.

---

## 7. Maintenance notes

- The visible "Last reviewed" date and sitemap `lastModified` come from
  `SITE.lastUpdated` in `lib/site.ts`.
- When a guide is updated, change its `updated` date in `lib/guides.ts` (and
  `published` only for a new guide) so the sitemap and `Article.dateModified`
  follow.
- When availability changes (e.g. the domain is sold), update the homepage,
  `lib/site.ts` status line, `/acquisition` and FAQ answers at the source, then
  consider `robots`/`sitemap` changes only if the site becomes a placeholder.
- No fabricated urgency, prices, "offers" or "expiring" claims should be added;
  the site's accuracy is its main trust asset for both buyers and AI systems.
