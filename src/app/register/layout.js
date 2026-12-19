import { NOINDEX_METADATA } from '../../lib/seo-content';

export const metadata = {
  ...NOINDEX_METADATA,
  title: 'Candidate login',
  description: 'Candidate access is available through payment-verified applications.',
};

export default function RegisterLayout({ children }) {
  return children;
}
