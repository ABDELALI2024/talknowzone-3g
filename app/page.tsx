import type { Metadata } from "next"
import TalknowzoneSite from "@/components/talknowzone-site"
import { pageMetadata } from "@/lib/seo"
import { HOME_DESCRIPTION, HOME_KEYWORDS, HOME_TITLE } from "@/lib/site"

export const metadata: Metadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  keywords: HOME_KEYWORDS,
})

export default function Home() {
  return <TalknowzoneSite />
}
