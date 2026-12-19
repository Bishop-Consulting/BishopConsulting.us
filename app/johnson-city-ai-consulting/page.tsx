import Image from 'next/image';
import Link from 'next/link';
import { pageMetadata, SITE_URL } from '../seo';

export const metadata = pageMetadata('/johnson-city-ai-consulting/');

const faqs = [
  ['Is there an AI consultant in Johnson City, Tennessee?',
    'Yes. Bishop Consulting is an AI consulting firm with a team in Johnson City, Tennessee. We help small businesses automate back-office work with AI, and we visit businesses on-site within 60 miles of Johnson City.'],
  ['Which areas around Johnson City do you serve?',
    'We serve Johnson City and the Tri-Cities, including Kingsport, Bristol and Jonesborough, with on-site visits within 60 miles. We also meet with businesses remotely.'],
  ['What can AI do for a small business?',
    'AI can review incoming requests, summarize information, draft replies, prepare quotes and invoices, and pull research together. We set it up so staff review the work before anything goes to a customer.'],
  ['Which software do you work with?',
    'We work with SAP, Oracle, Ellucian Banner, QuickBooks, Salesforce, Zapier, n8n, Excel, Google Sheets and MLS systems such as TVRMLS. We usually build on the tools a business already uses.'],
  ['How much does AI consulting cost?',
    'Every project starts with a free quote. Tell us what you want to improve and what software you use, and we outline the work and estimated cost before you decide.']
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  url: `${SITE_URL}/johnson-city-ai-consulting/`,
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <section className="page-intro with-photo">
        <div className="wrap">
          <p className="crumb"><Link href="/">Home</Link><span>/</span>Johnson City, TN</p>
          <h1>AI consulting in Johnson City, TN</h1>
          <p>Bishop Consulting helps small businesses in Johnson City and the Tri-Cities use AI and automation to cut down on repetitive back-office work.</p>
        </div>
        <Image src="/assets/main-street.webp" alt="Main Street in downtown Johnson City, Tennessee" width="1280" height="960" />
      </section>

      <section className="wrap industry-example">
        <div>
          <h2>Local, practical AI for small businesses</h2>
          <p>Our team works on-site with businesses within 60 miles of Johnson City, including Kingsport, Bristol and Jonesborough, and remotely anywhere. We start with how your work gets done today, then automate the steps that take the most time.</p>
          <Link className="text-link" href="/client-success/">Explore client stories <svg aria-hidden="true"><use href="#arrow"/></svg></Link>
        </div>
        <div>
          <h3>What we do</h3>
          <ol>
            <li><h4><Link href="/workflow-assessment/">Workflow assessment</Link></h4><p>Follow a recent job from first call to payment and find where work slows down.</p></li>
            <li><h4><Link href="/process-automation/">Process automation</Link></h4><p>Connect scheduling, sales and billing so finished work moves straight into invoicing.</p></li>
            <li><h4><Link href="/ai-implementation/">AI implementation</Link></h4><p>Set up AI to review requests, summarize information and draft replies for staff to approve.</p></li>
            <li><h4><Link href="/business-reporting/">Business reporting and FP&amp;A</Link></h4><p>Combine invoices, job records and spreadsheets into reports you can trust.</p></li>
          </ol>
        </div>
      </section>

      <section className="wrap industry-example">
        <div>
          <h2>Johnson City clients</h2>
          <p>We’ve worked with Ryan and Sarah McKinney at Keller Williams Johnson City on AI property research across 200+ deals, and with Science Hill High School on a district-wide media server for over 4,200 students.</p>
          <Link className="text-link" href="/client-success/#mckinney">Read the Keller Williams story <svg aria-hidden="true"><use href="#arrow"/></svg></Link>
        </div>
        <div>
          <h3>Specialties</h3>
          <ol>
            <li><h4><Link href="/mls/">MLS integrations</Link></h4><p>AI assistants connected to TVRMLS data for comparable sales and seller updates.</p></li>
            <li><h4><Link href="/erp/">ERP consulting</Link></h4><p>SAP, Oracle and Ellucian Banner, including AI agents and ABAP development.</p></li>
            <li><h4><Link href="/agentic-workflow-optimization/">Agentic workflows</Link></h4><p>Zapier and n8n automations across the apps you already use.</p></li>
          </ol>
        </div>
      </section>

      <section className="wrap approach">
        <div>
          <h2>Common questions</h2>
          <Link className="text-link" href="/about/#service-areas">Service areas <svg aria-hidden="true"><use href="#arrow"/></svg></Link>
        </div>
        <div className="steps">
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
