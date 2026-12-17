import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://talknowzone.com'),
  title: 'Talknowzone.com – Premium EdTech & Language Learning Domain for Sale',
  description: 'Acquire Talknowzone.com, a memorable .COM domain for language learning, EdTech, children’s education, e-learning and AI-powered educational platforms.',
  alternates: { canonical: 'https://talknowzone.com/' },
  openGraph: {
    type: 'website',
    url: 'https://talknowzone.com/',
    title: 'Talknowzone.com – Premium EdTech & Language Learning Domain for Sale',
    description: 'A memorable .COM domain for language learning, EdTech, children’s education, e-learning and AI-powered educational platforms.',
    siteName: 'Talknowzone.com',
    images: [{ url: '/talknowzone-learning-world.png', width: 1024, height: 682, alt: 'A connected learning world for the Talknowzone.com domain opportunity' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Talknowzone.com – Premium EdTech & Language Learning Domain for Sale',
    description: 'A memorable .COM domain for language learning, EdTech and educational technology.',
    images: ['/talknowzone-learning-world.png'],
  },
  robots: { index: true, follow: true },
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
