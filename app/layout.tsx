import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { HOME_DESCRIPTION, HOME_KEYWORDS, HOME_TITLE, SITE } from '@/lib/site'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE.shortName}`,
  },
  description: HOME_DESCRIPTION,
  applicationName: SITE.name,
  authors: [{ name: 'Talknowzone.com domain owner', url: `${SITE.url}/about` }],
  creator: 'Talknowzone.com',
  publisher: 'Talknowzone.com',
  category: 'Domain name for sale',
  keywords: HOME_KEYWORDS,
  openGraph: {
    type: 'website',
    url: `${SITE.url}/`,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    siteName: SITE.name,
    locale: SITE.locale,
    images: [
      {
        url: SITE.ogImage,
        width: SITE.ogImageWidth,
        height: SITE.ogImageHeight,
        alt: SITE.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [SITE.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f8faff',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
