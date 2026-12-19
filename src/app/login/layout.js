import { NOINDEX_METADATA } from '../../lib/seo-content';

export const metadata = {
  ...NOINDEX_METADATA,
  title: 'Candidate login',
  description: 'Access your payment-verified Auric City Jobs application.',
};

export default function LoginLayout({ children }) {
  return children;
}
