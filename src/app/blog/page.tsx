import GuidesPage, { metadata as guidesMetadata } from '@/app/guides/page';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  ...guidesMetadata,
  alternates: {
    canonical: 'https://bengalcampus.in/guides',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default GuidesPage;
