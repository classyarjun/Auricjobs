import { NOINDEX_METADATA } from '../../lib/seo-content';

export const metadata = {
  ...NOINDEX_METADATA,
  title: 'Manage job listings',
  description: 'Auric City Jobs listing administration.',
};

export default function AdminLayout({ children }) {
  return children;
}
