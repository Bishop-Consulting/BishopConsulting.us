import type { Metadata } from 'next';

export const SITE_URL = 'https://bishopconsulting.us';
export const SITE_NAME = 'Bishop Consulting';
export const EMAIL = 'service@bishopconsulting.us';
export const SOCIAL = [
  'https://www.instagram.com/bishopconsultingllc/',
  'https://x.com/bishopITconsult',
  'https://www.linkedin.com/company/bishop-consulting-us/'
];

const OG_IMAGE = { url: '/opengraph-image.png', width: 1200, height: 630, alt: 'Bishop Consulting, AI consulting for small businesses' };

// Every indexable page, used for the sitemap and llms.txt. Keep /industries/ out: that page was removed.
export const pages: { path: string; title: string; description: string; priority: number }[] = [
  { path: '/', title: 'AI Consulting & Automation in Johnson City, TN', priority: 1,
    description: 'Bishop Consulting helps small businesses in Johnson City, TN, the Tri-Cities and Brownwood, TX automate back-office work with AI, process automation, ERP and CRM integrations.' },
  { path: '/johnson-city-ai-consulting/', title: 'AI Consulting in Johnson City, TN', priority: 0.9,
    description: 'Looking for AI consulting in Johnson City, TN? Bishop Consulting helps Tri-Cities small businesses in Johnson City, Kingsport, Bristol and Jonesborough automate work with AI.' },
  { path: '/about/', title: 'About Us', priority: 0.8,
    description: 'Meet the four-person Bishop Consulting team helping small businesses put AI to work in Johnson City, Tennessee, Brownwood, Texas and remotely.' },
  { path: '/client-success/', title: 'Client Success Stories', priority: 0.8,
    description: 'How Bishop Consulting helped Keller Williams Johnson City, Koufax 137 LLC, Science Hill High School and Hyperion Electric automate research, reporting and operations.' },
  { path: '/workflow-assessment/', title: 'Workflow Assessment', priority: 0.8,
    description: 'We follow a recent job from first call to payment, measure where work slows down and rank changes by time saved. Workflow assessments for small businesses.' },
  { path: '/process-automation/', title: 'Process Automation', priority: 0.8,
    description: 'Process automation for small businesses: we connect scheduling, sales and billing software so a completed job moves straight into invoicing without retyping.' },
  { path: '/ai-implementation/', title: 'AI Implementation', priority: 0.8,
    description: 'Practical AI implementation for small businesses. We set up AI to help staff review requests, summarize information and draft replies, with people approving the work.' },
  { path: '/business-reporting/', title: 'Business Reporting & FP&A', priority: 0.8,
    description: 'Business reporting and FP&A for small businesses: we combine invoices, job records and spreadsheets into reports your team can check against the original records.' },
  { path: '/agentic-workflow-optimization/', title: 'Agentic Workflow Optimization with Zapier & n8n', priority: 0.8,
    description: 'Agentic workflow optimization with Zapier and n8n. We build AI agents and automations on your existing tools to remove repetitive tasks and give your team more time with clients.' },
  { path: '/erp/', title: 'ERP Consulting for SAP, Oracle & Ellucian Banner', priority: 0.8,
    description: 'ERP consulting for SAP, Oracle and Ellucian Banner, including SAP Joule, AI agent development, ABAP programming and agentic workflows in SAP and Oracle.' },
  { path: '/crm/', title: 'CRM Integrations & Salesforce Consulting', priority: 0.8,
    description: 'We connect Salesforce or your existing CRM to the tools your team already uses with custom apps, AI agents, dashboards and automated workflows.' },
  { path: '/mls/', title: 'MLS Integrations & AI for Real Estate Agents', priority: 0.7,
    description: 'We connect AI assistants to MLS data for property research, comparable sales and weekly seller updates, including TVRMLS integrations using MCP.' },
  { path: '/local-media-servers/', title: 'Local Media Servers for Schools & Businesses', priority: 0.7,
    description: 'Husky is our private media server for schools and businesses, built from Jellyfin. Local streaming, LDAP sign-in, library access, setup and ongoing maintenance.' },
  { path: '/trades/', title: 'Automation for Trades & Field Services', priority: 0.7,
    description: 'Connect estimates, scheduling and billing for electricians, plumbers, HVAC and field crews. Automated follow-ups, invoices from field notes and route planning.' },
  { path: '/restaurants/', title: 'Automation for Restaurants & Cafés', priority: 0.7,
    description: 'Keep phone, email and online orders in sync for the kitchen and front counter. Practical automation and AI for restaurants, cafés, bakeries and caterers.' },
  { path: '/retail/', title: 'Automation for Independent Retail', priority: 0.7,
    description: 'Use sales records to decide what to reorder and which customers need a call. Inventory, special order and point of sale automation for independent retailers.' },
  { path: '/auto-repair/', title: 'Automation for Auto Repair Shops', priority: 0.7,
    description: 'Track repairs waiting on parts or customer approval, from the first estimate to pickup. Workflow automation for auto repair shops and service advisors.' },
  { path: '/real-estate/', title: 'Automation for Real Estate & Property Management', priority: 0.7,
    description: 'Coordinate maintenance visits, listing details and owner updates. Automation and AI for real estate agents, landlords and property managers.' },
  { path: '/professional-services/', title: 'Automation for Professional Services Firms', priority: 0.7,
    description: 'Organize client requests and document collection for accounting, bookkeeping and consulting practices, with less data entry at month end.' },
  { path: '/dental-offices/', title: 'Automation for Dental Offices', priority: 0.7,
    description: 'Manage dental supply orders, vendor purchasing and equipment service records without using patient data. Back-office automation for dental practices.' },
  { path: '/manufacturers/', title: 'Automation for Small Manufacturers', priority: 0.7,
    description: 'Compare quotes with actual material and labor costs for machine shops, fabricators and small production teams. Work order and costing automation.' },
  { path: '/manufacturing/', title: 'Forecasting Production Costs (Demo)', priority: 0.5,
    description: 'A production cost forecasting and reporting demo built from three years of simulated production and accounting records for a fictional chemical manufacturer.' },
  { path: '/accounts-payable/', title: 'Reviewing Unpaid Invoices (SAP AP Demo)', priority: 0.5,
    description: 'An SAP accounts payable demo showing overdue invoices, upcoming payments, aging and possible duplicate invoices that need a second look.' }
];

/** Metadata for a page in `pages`: title, description, canonical URL and social cards. */
export function pageMetadata(path: string): Metadata {
  const page = pages.find(p => p.path === path);
  if (!page) throw new Error('No SEO entry for ' + path);
  const title = path === '/' ? `${SITE_NAME} | ${page.title}` : `${page.title} | ${SITE_NAME}`;
  return {
    title: { absolute: title },
    description: page.description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: 'en_US',
      url: path,
      title,
      description: page.description,
      images: [OG_IMAGE]
    },
    twitter: {
      card: 'summary_large_image',
      site: '@bishopITconsult',
      title,
      description: page.description,
      images: [OG_IMAGE.url]
    }
  };
}

/** JSON-LD breadcrumb for an inner page. */
export function breadcrumb(path: string, name: string, parent?: { name: string; path: string }) {
  const items = [{ name: 'Home', path: '/' }, ...(parent ? [parent] : []), { name, path }];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem', position: i + 1, name: item.name, item: SITE_URL + item.path
    }))
  };
}
