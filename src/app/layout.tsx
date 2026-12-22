import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import { Analytics } from '@vercel/analytics/next';
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://rifizul.xyz'),
  title: 'Arif Izzul | AI Product Builder',
  description:
    'Real problems, shipped fast. Arif Izzul turns business bottlenecks into working web, Android, and 3D products.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Arif Izzul | AI Product Builder',
    description:
      'Real problems, shipped fast. Selected work: Pundia, Sanding, and Wiro Rakindo.',
    url: 'https://rifizul.xyz',
    siteName: 'Arif Izzul',
    type: 'website',
    images: [
      {
        url: '/images/pundia.png',
        width: 1024,
        height: 640,
        alt: 'Pundia flagship product built by Arif Izzul',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arif Izzul | AI Product Builder',
    description:
      'Real problems, shipped fast. Selected work: Pundia, Sanding, and Wiro Rakindo.',
    images: ['/images/pundia.png'],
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
