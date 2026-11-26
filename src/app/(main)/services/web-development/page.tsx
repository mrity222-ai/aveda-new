import type { Metadata } from 'next';
import WebDevelopmentClient from './client';

export const metadata: Metadata = {
  title: 'Professional Websites for Growing Businesses | Packages from ₹15,000 | Aveda Technologies',
  description: 'Lead-generating websites with WhatsApp, calculators and automation, built for solar, EV, restaurants, clinics, real estate and local businesses. One-time packages from ₹15,000 with optional monthly care.',
  openGraph: {
    title: 'Professional Websites for Growing Businesses | Packages from ₹15,000 | Aveda Technologies',
    description: 'Lead-generating websites with WhatsApp, calculators and automation, built for solar, EV, restaurants, clinics, real estate and local businesses. One-time packages from ₹15,000 with optional monthly care.',
  },
  twitter: {
    title: 'Professional Websites for Growing Businesses | Packages from ₹15,000 | Aveda Technologies',
    description: 'Lead-generating websites with WhatsApp, calculators and automation, built for solar, EV, restaurants, clinics, real estate and local businesses. One-time packages from ₹15,000 with optional monthly care.',
  }
};

export default function WebDevelopmentPage() {
    return <WebDevelopmentClient />;
}
