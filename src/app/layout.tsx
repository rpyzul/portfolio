import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import { Analytics } from '@vercel/analytics/next';
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://rifizul.xyz'),
  title: 'Arif Izzul | AI Product Builder',
  description:
    'I turn business problems into shipped products. Selected work: Pundia, Sanding, and Wiro Rakindo.',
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
