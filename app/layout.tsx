import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import StickyCallButton from '@/components/StickyCallButton'
import { siteConfig } from '@/lib/siteConfig'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: 'Yu Mi Kim-Reynolds | Criminal Defense Attorney, Medina OH',
    template: '%s',
  },
  description:
    'Criminal defense attorney serving Medina County, Wayne County, and Northeast Ohio. OVI/DUI, domestic violence, drug charges, warrants, and more. Call (330) 331-9172.',
  keywords: [
    'criminal defense attorney Medina Ohio',
    'criminal lawyer Medina County',
    'OVI attorney Medina Ohio',
    'DUI lawyer Wayne County',
    'domestic violence attorney Ohio',
    'drug charges lawyer Northeast Ohio',
    'felony non-support Ohio',
    'child support contempt defense Ohio',
    'criminal defense Wayne County',
    'bench warrant Medina Ohio',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.domain,
    siteName: siteConfig.firmName,
    title: 'Criminal Defense Attorney – Medina & Wayne County Ohio',
    description: 'Experienced criminal defense representation for people facing real charges in Northeast Ohio.',
    images: [{ url: '/link-preview.jpg', width: 1200, height: 630, alt: 'Law Office of Yu Mi Kim-Reynolds — Criminal Defense Attorney' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: '/favicon_dark.png', type: 'image/png' }],
    apple: '/favicon_dark.png',
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LegalService',
      '@id': `${siteConfig.domain}/#legalservice`,
      name: siteConfig.firmName,
      url: siteConfig.domain,
      telephone: siteConfig.phone,
      email: siteConfig.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: siteConfig.address.street,
        addressLocality: siteConfig.address.city,
        addressRegion: siteConfig.address.stateShort,
        postalCode: siteConfig.address.zip,
        addressCountry: 'US',
      },
      areaServed: [
        { '@type': 'County', name: 'Medina County', containedInPlace: { '@type': 'State', name: 'Ohio' } },
        { '@type': 'County', name: 'Wayne County', containedInPlace: { '@type': 'State', name: 'Ohio' } },
        { '@type': 'County', name: 'Summit County', containedInPlace: { '@type': 'State', name: 'Ohio' } },
      ],
      serviceType: 'Criminal Defense',
      priceRange: '$$',
      sameAs: [siteConfig.facebookUrl],
    },
    {
      '@type': 'Attorney',
      '@id': `${siteConfig.domain}/#attorney`,
      name: siteConfig.attorney,
      url: `${siteConfig.domain}/about`,
      worksFor: { '@id': `${siteConfig.domain}/#legalservice` },
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: 'The University of Akron School of Law' },
        { '@type': 'CollegeOrUniversity', name: 'Illinois State University' },
        { '@type': 'CollegeOrUniversity', name: 'Purdue University' },
      ],
      memberOf: [
        { '@type': 'Organization', name: 'Medina County Bar Association' },
        { '@type': 'Organization', name: 'Wayne County Bar Association' },
        { '@type': 'Organization', name: 'Ohio State Bar Association' },
      ],
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <StickyCallButton />
      </body>
    </html>
  )
}
