import type { Metadata } from 'next';
import CaseStudiesClient from './client';

export const metadata: Metadata = {
  title: 'Case Studies & Delivered Projects | Aveda Technologies',
  description:
    'Explore verified client case studies and live projects by Aveda Technologies across Solar EPC, Food & Restaurants, FinTech Media, and SaaS Cloud Platforms.',
  openGraph: {
    title: 'Case Studies & Delivered Projects | Aveda Technologies',
    description:
      'Explore verified client case studies and live projects by Aveda Technologies across Solar EPC, Food & Restaurants, FinTech Media, and SaaS Cloud Platforms.',
  },
  twitter: {
    title: 'Case Studies & Delivered Projects | Aveda Technologies',
    description:
      'Explore verified client case studies and live projects by Aveda Technologies across Solar EPC, Food & Restaurants, FinTech Media, and SaaS Cloud Platforms.',
  },
};

export default function CaseStudiesPage() {
  return <CaseStudiesClient />;
}
