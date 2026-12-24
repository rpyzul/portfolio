import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import { Analytics } from '@vercel/analytics/next';
import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#050505',
  colorScheme: 'dark',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://rifizul.xyz'),
  title: 'Arif Izzul | Product Designer',
  description:
    'Product designer turning business problems into working web, Android, and 3D products.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Arif Izzul | Product Designer',
    description:
      'Product designer turning business problems into working web, Android, and 3D products. Selected work: Pundia, Sanding, and Wiro Rakindo.',
    url: 'https://rifizul.xyz',
    siteName: 'Arif Izzul',
    type: 'website',
    images: [
      {
        url: '/images/og-home.png',
        width: 1200,
        height: 630,
        alt: 'Arif Izzul, Product Designer: Idea to launch',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arif Izzul | Product Designer',
    description:
      'Product designer turning business problems into working web, Android, and 3D products. Selected work: Pundia, Sanding, and Wiro Rakindo.',
    images: ['/images/og-home.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        {process.env.VERCEL === '1' ? <Analytics /> : null}
      </body>
    </html>
  );
}
