import type { Metadata, Viewport } from 'next';
import SiteShell from './site-shell';
import './globals.css';

export const metadata: Metadata = {
  title: 'Bishop Consulting',
  description:
    'Bishop Consulting helps existing businesses save time and money with practical AI workflow optimization, automation, and operating systems.',
  icons: {
    icon: '/favicon-32x32.png',
    apple: '/apple-touch-icon.png'
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head><link rel="license" href="/assets/credits.txt" type="text/plain" /></head>
      <body id="home"><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
