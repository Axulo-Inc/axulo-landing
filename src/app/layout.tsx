import type { Metadata } from 'next';
import { Inter, Montserrat, Syncopate } from 'next/font/google';
import '@/styles/globals.css';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import Hotjar from '@/components/Hotjar';
import { analyticsConfig, siteConfig } from '@/lib/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' });
const syncopate = Syncopate({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-syncopate' });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Intelligence Tracks Progress`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  alternates: { canonical: '/' },
  keywords: [
    'Axulo',
    'ICT systems integration',
    'software development',
    'digital platforms',
    'industry technology solutions',
    'business technology',
    'systems integration',
    'South African ICT company',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_ZA',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Intelligence Tracks Progress`,
    description: siteConfig.description,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: `${siteConfig.name} preview` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | Intelligence Tracks Progress`,
    description: siteConfig.description,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable} ${syncopate.variable} scroll-smooth`}>
      <body className={inter.className}>
        {children}
        <GoogleAnalytics gaId={analyticsConfig.gaId} />
        <Hotjar hjid={analyticsConfig.hotjarId} hjsv={analyticsConfig.hotjarVersion} />
      </body>
    </html>
  );
}
