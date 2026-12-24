export type Faq = {
  q: string
  a: string
}

const whatIsFaq: Faq = {
  q: "What is Talknowzone.com?",
  a: "Talknowzone.com is a .com domain name offered for acquisition, with potential applications in language learning, educational technology, digital communication and interactive education.",
}

const whoBenefitsFaq: Faq = {
  q: "Who could benefit from Talknowzone.com?",
  a: "EdTech startups, language learning companies, educational gaming businesses, online learning platforms and AI-powered education companies may find the name relevant to their brand.",
}

const languageAppFaq: Faq = {
  q: "Is Talknowzone.com suitable for a language learning app?",
  a: "The name has a natural connection to conversation, communication and language learning, making it a potential brand for language education applications.",
}

const kidsFaq: Faq = {
  q: "Could Talknowzone.com be used for children's educational products?",
  a: "It could be considered for interactive learning applications, educational games and children's digital education platforms.",
}

const availableFaq: Faq = {
  q: "Is Talknowzone.com available for purchase?",
  a: "The domain is offered for sale. Contact the owner directly to confirm current availability and acquisition terms.",
}

const acquireFaq: Faq = {
  q: "How can I acquire Talknowzone.com?",
  a: "Contact the domain owner at abdelali.domains@gmail.com to discuss a potential acquisition, terms and the transfer process.",
}

const meaningFaq: Faq = {
  q: "What does the name Talknowzone mean?",
  a: "Talknowzone is built from three English words: 'talk', 'now' and 'zone'. Read together, they suggest a place where conversation and learning happen right now — an idea that fits speaking practice, language exchange, tutoring and AI conversation tools. It is a suggestive compound name rather than a single dictionary word.",
}

const industryFaq: Faq = {
  q: "Which industry is Talknowzone.com associated with?",
  a: "The domain is positioned for education technology (EdTech) and language learning. Related categories include e-learning, children's education, AI-powered education, communication apps and educational games. These are intended applications for a future brand, not existing business activities.",
}

const companyFaq: Faq = {
  q: "Is Talknowzone.com an existing company or product?",
  a: "No. Talknowzone.com is a domain name offered for acquisition. No company, products, services, customers, revenue or technology are included or implied.",
}

const typeFaq: Faq = {
  q: "What type of domain name is Talknowzone.com?",
  a: "Talknowzone.com is a .com top-level domain name with 11 characters before the dot: T-A-L-K-N-O-W-Z-O-N-E. It contains no hyphens, numbers or non-Latin characters.",
}

const englishFaq: Faq = {
  q: "What language is the name Talknowzone in?",
  a: "The name is made from English words, which suits English-language brands and a global audience. Buyers targeting other languages should check how the name is pronounced and spelled in those markets.",
}

const distinctiveFaq: Faq = {
  q: "What makes Talknowzone.com distinctive?",
  a: "Talknowzone.com joins a speaking verb ('talk'), a time cue ('now') and a place cue ('zone') in a single .com that can be said in three syllables and spelled as three familiar words. Its distinctiveness comes from that combination rather than from an invented or rare word. No claim is made that it is the best or the only domain of its kind; buyers should compare alternatives and complete their own due diligence.",
}

const verifyFaq: Faq = {
  q: "How can I verify information about Talknowzone.com?",
  a: "This website is the domain owner's own presentation of the name. For anything related to availability, price or transfer, contact the owner directly at abdelali.domains@gmail.com.",
}

const adultsFaq: Faq = {
  q: "Is Talknowzone.com suitable for adult learners as well as children?",
  a: "The tone is neutral. 'Zone' can feel playful for children's products and practical for an adult learning space, while 'talk' and 'now' speak to busy adults who want to practise speaking straight away. Suitability depends on how the future brand presents itself.",
}

const aiFaq: Faq = {
  q: "Could Talknowzone.com work for an AI tutor or speaking practice app?",
  a: "It could. 'Talk' and 'now' point to live, conversational interaction, which matches AI speaking coaches, conversation practice tools and instant-feedback learning apps. Any use would depend on the future owner's product and brand plans.",
}

const usesFaq: Faq = {
  q: "What are the potential applications of Talknowzone.com?",
  a: "Potential applications include a language learning app, a children's speaking or reading product, an e-learning or tutoring platform, an AI conversation tutor, a language exchange community or an educational game. These are possibilities for a future brand, not products that currently exist.",
}

const notIncludedFaq: Faq = {
  q: "What is not included with the domain?",
  a: "No company, team, products, services, customers, revenue, technology or social media profiles are included or implied. No trademark registration is claimed. Ask the owner directly about anything beyond the domain name itself.",
}

const priceFaq: Faq = {
  q: "Is the price of Talknowzone.com published?",
  a: "No. The domain is offered for private negotiation and no asking price is published. Contact the owner to confirm availability and discuss terms.",
}

const escrowFaq: Faq = {
  q: "Can I use a domain broker or escrow service?",
  a: "Yes. Buyers and sellers commonly use a recognized domain escrow service or marketplace so that funds are held until the transfer is verified. Ask the owner which transfer method they prefer before agreeing to terms.",
}

const websiteIncludedFaq: Faq = {
  q: "Is the website included with the domain?",
  a: "This website presents the domain name and explains its potential. Ask the owner in writing what, if anything, beyond the domain itself is included in a proposed acquisition.",
}

const trademarkFaq: Faq = {
  q: "Does Talknowzone.com come with a trademark?",
  a: "No trademark registration is claimed. A domain name and a trademark are separate rights, so a buyer should run a trademark clearance search in the intended markets before using the name commercially.",
}

export const HOME_FAQS: Faq[] = [
  whatIsFaq,
  whoBenefitsFaq,
  languageAppFaq,
  kidsFaq,
  availableFaq,
  acquireFaq,
]

export const FAQ_GROUPS: { id: string; title: string; items: Faq[] }[] = [
  {
    id: "about",
    title: "About the domain",
    items: [whatIsFaq, meaningFaq, industryFaq, companyFaq, typeFaq, englishFaq, distinctiveFaq, verifyFaq],
  },
  {
    id: "suitability",
    title: "Suitability and use",
    items: [whoBenefitsFaq, languageAppFaq, kidsFaq, adultsFaq, aiFaq, usesFaq, notIncludedFaq],
  },
  {
    id: "acquisition",
    title: "Acquisition",
    items: [availableFaq, acquireFaq, priceFaq, escrowFaq, websiteIncludedFaq, trademarkFaq],
  },
]

export const ALL_FAQS: Faq[] = FAQ_GROUPS.flatMap((group) => group.items)

export const ACQUISITION_FAQS: Faq[] =
  FAQ_GROUPS.find((group) => group.id === "acquisition")?.items ?? []
