export const SITE = {
  name: "Talknowzone.com",
  shortName: "Talknowzone",
  domain: "talknowzone.com",
  url: "https://talknowzone.com",
  email: "abdelali.domains@gmail.com",
  inquirySubject: "Talknowzone.com Acquisition Inquiry",
  language: "en",
  locale: "en_US",
  image: "/talknowzone-learning-world.png",
  imageWidth: 1024,
  imageHeight: 682,
  imageAlt: "A colorful connected learning world with speech and education-inspired forms",
  lastUpdated: "2026-12-24",
} as const

export const HOME_TITLE =
  "Talknowzone.com – Premium EdTech & Language Learning Domain for Sale"

export const HOME_DESCRIPTION =
  "Acquire Talknowzone.com, a memorable .COM domain for language learning, EdTech, children’s education, e-learning and AI-powered educational platforms."

export const INQUIRY_MAILTO = `mailto:${SITE.email}?subject=${encodeURIComponent(SITE.inquirySubject)}&body=${encodeURIComponent(
  "Hello,\n\nI am interested in acquiring Talknowzone.com.\n\nPlease provide further information about its availability and acquisition terms.\n\nBest regards,",
)}`

export const HOME_KEYWORDS = [
  "Talknowzone.com",
  "Talknowzone domain",
  "premium domain for sale",
  "EdTech domain for sale",
  "language learning domain",
  "education technology domain",
  "brandable .com domain",
  ".com domain for acquisition",
]

export const BRAND = {
  entityType: "Domain name offered for acquisition",
  industry: "Education technology (EdTech) and language learning",
  semanticCategory: "Domain name and brand asset",
  positioning:
    "A short, three-word .com that brings together conversation ('talk'), immediacy ('now') and a place for activity ('zone') for brands in learning and communication.",
  brandDescription:
    "Talknowzone.com is a .com domain name offered for acquisition as a brand for learning, language and communication.",
  shortDescription:
    "Talknowzone.com is a .com domain name offered for acquisition, with potential applications in language learning, EdTech, children’s education, e-learning and AI-powered education.",
  entityDescription:
    "Talknowzone.com is a .com domain name offered for acquisition by its owner. It combines the English words 'talk', 'now' and 'zone' to suggest conversation, immediacy and a place for learning. The name is positioned for potential use by language learning, education technology, children’s learning, e-learning, AI education and communication brands. It is a domain name only: no company, products, customers, revenue or technology are included or implied.",
} as const

export const TARGET_AUDIENCES = [
  "Founders and product teams building language learning or speaking practice apps",
  "Education technology (EdTech) and e-learning companies naming a new product or brand",
  "Children’s education publishers, studios and KidsTech startups",
  "AI tutoring and conversational learning companies",
  "Language exchange, communication and tutoring platforms",
  "Brand consultancies, naming agencies and domain investors evaluating a premium .com",
]

export const GEOGRAPHY = {
  summary: "Global, English-language audience",
  detail:
    "The name is built from English words and uses the global .com extension. It is not tied to a country, region or single language market, and no country-specific service is claimed.",
} as const

export const VERIFIED_FACTS: { label: string; value: string }[] = [
  { label: "Official domain name", value: "Talknowzone.com (a .com top-level domain)" },
  { label: "Official website", value: "https://talknowzone.com/" },
  {
    label: "Status",
    value:
      "Offered for acquisition by the domain owner. Availability, price and terms are confirmed directly by the owner.",
  },
  {
    label: "Name structure",
    value: "Three English words joined: talk + now + zone. 11 characters before the .com, with no hyphens or numbers.",
  },
  {
    label: "Industry positioning",
    value:
      "Education technology (EdTech), language learning, e-learning, children’s education, AI education and communication apps.",
  },
  {
    label: "Geographic scope",
    value: GEOGRAPHY.summary + ". No country-specific service or targeting is claimed.",
  },
  { label: "Language", value: "English" },
  { label: "Acquisition contact", value: "abdelali.domains@gmail.com" },
]

export const NOT_INCLUDED = [
  "No operating company, business entity or team",
  "No products, services or technology",
  "No customers, users, traffic or revenue",
  "No social media profiles or third-party listings",
  "No trademark registration or trademark rights",
  "No published price — terms are discussed directly with the owner",
  "No guarantee of search rankings, indexing or AI recommendations",
]

export const CORE_TOPICS = [
  "Talknowzone.com domain name offered for acquisition",
  "Domain names for language learning and EdTech brands",
  "Education technology (EdTech) naming and branding",
  "Language learning app branding",
  "Choosing and acquiring a .com domain name",
  "Education technology and domain name terminology",
]

export const APPLICATIONS = [
  {
    id: "language-learning",
    title: "Language learning",
    summary: "Conversation practice, vocabulary, pronunciation and structured lessons.",
  },
  {
    id: "kidstech",
    title: "KidsTech & learning",
    summary: "Playful, safe digital products that help young learners talk, read and discover.",
  },
  {
    id: "elearning",
    title: "EdTech & e-learning",
    summary: "Online courses, tutoring platforms and classroom tools for schools and adults.",
  },
  {
    id: "ai-education",
    title: "AI-powered education",
    summary: "AI tutors, speaking coaches and personalized study assistants.",
  },
  {
    id: "communication",
    title: "Communication apps",
    summary: "Language exchange, speaking clubs and tools that help people connect.",
  },
  {
    id: "educational-gaming",
    title: "Educational gaming",
    summary: "Gamified vocabulary challenges, quizzes and learning adventures.",
  },
] as const

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  })
}
