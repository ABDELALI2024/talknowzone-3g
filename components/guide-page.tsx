import type { ReactNode } from "react"
import { JsonLd } from "@/components/json-ld"
import {
  AnswerBox,
  ArticleLayout,
  Breadcrumbs,
  CtaBand,
  PageHero,
  SiteFooter,
  SiteHeader,
} from "@/components/site-chrome"
import type { Guide } from "@/lib/guides"
import { formatDate } from "@/lib/site"
import { guideGraph } from "@/lib/structured-data"

export function GuidePage({
  guide,
  answerQuestion,
  answerText,
  children,
}: {
  guide: Guide
  answerQuestion: string
  answerText: string
  children: ReactNode
}) {
  return (
    <>
      <JsonLd data={guideGraph(guide)} />
      <SiteHeader currentPath="/guides" />
      <main id="main">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Guides", href: "/guides" },
            { name: guide.shortTitle },
          ]}
        />
        <PageHero
          eyebrow={`${guide.category} guide`}
          title={guide.title}
          lede={guide.lede}
          meta={
            <>
              <span>Updated {formatDate(guide.updated)}</span>
              <span>Published by the Talknowzone.com domain owner</span>
            </>
          }
        />
        <div className="page-body">
          <div className="container">
            <AnswerBox question={answerQuestion}>{answerText}</AnswerBox>
            <ArticleLayout toc={guide.toc}>{children}</ArticleLayout>
          </div>
        </div>
        <CtaBand />
      </main>
      <SiteFooter />
    </>
  )
}
