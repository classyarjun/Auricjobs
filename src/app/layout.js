import './globals.css';
import { Providers } from './providers';
import ConditionalFooter from '../components/ConditionalFooter';
import { serializeJsonLd } from '../lib/seo-content';
import { SITE_URL } from '../lib/site';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Auric City Jobs | Find Your Next Opportunity',
    template: '%s | Auric City Jobs',
  },
  description: 'Explore current jobs in Auric City and apply securely.',
  applicationName: 'Auric City Jobs',
  openGraph: {
    type: 'website',
    siteName: 'Auric City Jobs',
    title: 'Auric City Jobs | Find Your Next Opportunity',
    description: 'Explore current jobs in Auric City and apply securely.',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary',
    title: 'Auric City Jobs | Find Your Next Opportunity',
    description: 'Explore current jobs in Auric City and apply securely.',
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
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Auric City Jobs',
      description: 'Job listings and application services for Auric City.',
      inLanguage: 'en-IN',
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Auric City Jobs',
      url: SITE_URL,
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-[#f5faf7]">
        <Providers>
          <div className="flex-grow">{children}</div>
          <ConditionalFooter />
        </Providers>
      </body>
    </html>
  );
}
