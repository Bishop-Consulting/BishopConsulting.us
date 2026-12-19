import type { Metadata, Viewport } from 'next';
import SiteShell from './site-shell';
import { EMAIL, SITE_NAME, SITE_URL, SOCIAL } from './seo';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description:
    'Bishop Consulting helps small businesses save time and money with practical AI, workflow automation, ERP and CRM integrations.',
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: { telephone: false, address: false, email: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32 48x48' },
      { url: '/icon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' }
    ],
    apple: '/apple-touch-icon.png'
  },
  manifest: '/site.webmanifest'
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0065b5'
};

// Organization facts only: no street address or phone number has been published.
const organization = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/assets/bishop-consulting.png`,
      image: `${SITE_URL}/opengraph-image.png`,
      email: EMAIL,
      description:
        'AI consulting for small businesses: workflow assessment, process automation, AI implementation, business reporting and FP&A, ERP (SAP, Oracle, Ellucian Banner) and CRM integrations.',
      sameAs: SOCIAL,
      knowsAbout: ['Artificial intelligence', 'Workflow automation', 'Zapier', 'n8n', 'SAP', 'Oracle', 'Ellucian Banner', 'Salesforce', 'QuickBooks', 'Financial planning and analysis', 'MLS integrations', 'Model Context Protocol'],
      areaServed: [
        { '@type': 'City', name: 'Johnson City', containedInPlace: { '@type': 'State', name: 'Tennessee' } },
        { '@type': 'City', name: 'Kingsport', containedInPlace: { '@type': 'State', name: 'Tennessee' } },
        { '@type': 'City', name: 'Bristol', containedInPlace: { '@type': 'State', name: 'Tennessee' } },
        { '@type': 'City', name: 'Jonesborough', containedInPlace: { '@type': 'State', name: 'Tennessee' } },
        { '@type': 'City', name: 'Brownwood', containedInPlace: { '@type': 'State', name: 'Texas' } },
        { '@type': 'City', name: 'Abilene', containedInPlace: { '@type': 'State', name: 'Texas' } },
        { '@type': 'City', name: 'Bangs', containedInPlace: { '@type': 'State', name: 'Texas' } },
        { '@type': 'Country', name: 'United States' }
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Consulting services',
        itemListElement: [
          ['Workflow assessment', '/workflow-assessment/'],
          ['Process automation', '/process-automation/'],
          ['AI implementation', '/ai-implementation/'],
          ['Business reporting and FP&A', '/business-reporting/'],
          ['Agentic workflow optimization', '/agentic-workflow-optimization/'],
          ['ERP consulting', '/erp/'],
          ['CRM integrations', '/crm/'],
          ['MLS integrations', '/mls/'],
          ['Local media servers', '/local-media-servers/']
        ].map(([name, path]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, url: SITE_URL + path } }))
      }
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      inLanguage: 'en-US',
      publisher: { '@id': `${SITE_URL}/#organization` }
    }
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="license" href="/assets/credits.txt" type="text/plain" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </head>
      <body id="home"><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
