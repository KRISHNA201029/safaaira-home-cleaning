import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'Safaaira.in | Premium Sofa, Curtain, Mattress & Carpet Cleaning',
  description: 'Deep Clean. Fresh Feel. Safe Homes. India’s premier fabric sanitization & steam cleaning service using German bio-enzymes, 140°C thermal steam, and 99.9% dust-mite eradication.',
  keywords: [
    'Sofa cleaning',
    'Curtain steam cleaning',
    'Mattress sanitization',
    'Carpet cleaning',
    'Fabric dry cleaning',
    'Urban fabric spa',
    'Safaaira',
  ],
  openGraph: {
    title: 'Safaaira.in — Premium Fabric Cleaning & Sanitization',
    description: 'German Bio-Enzyme Deep Extraction for Sofas, Curtains, Carpets & Mattresses. 7-day guarantee & same-day service.',
    type: 'website',
    url: 'https://safaaira.in',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Safaaira.in — Premium Fabric Care & Deep Clean',
    description: 'German Bio-Enzyme Deep Extraction for Sofas, Curtains, Carpets & Mattresses.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
