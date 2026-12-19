import { serializeJsonLd } from '../lib/seo-content';
import JobsHome from './JobsHome';

const HOME_DESCRIPTION = 'Explore job openings in Auric City, discover our hiring partners, apply securely, and keep your payment receipt.';

export const metadata = {
  title: {
    absolute: 'Auric City Jobs | Find Your Next Opportunity',
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    siteName: 'Auric City Jobs',
    title: 'Auric City Jobs | Find Your Next Opportunity',
    description: HOME_DESCRIPTION,
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary',
    title: 'Auric City Jobs | Find Your Next Opportunity',
    description: HOME_DESCRIPTION,
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Auric City Jobs',
            description: HOME_DESCRIPTION,
          }),
        }}
      />
      <JobsHome />
    </>
  );
}
