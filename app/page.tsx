import { pageMetadata } from './seo';
import { stories } from './client-success/stories';
import { ConsultationButton } from './consultation-modal';
import { Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export const metadata = pageMetadata('/');

export default function Page() {
  return (
    <>
      <section className="hero" aria-labelledby="headline">
        <div className="wrap">
          <div className="hero-copy">
            <h1 id="headline">AI integration for small businesses</h1>
            <p>We use AI to improve existing workflows and reduce repetitive tasks.</p>
            <ConsultationButton />
            <a className="google-rating" href="https://www.google.com/search?q=bishopconsulting.us+reviews">
              <span aria-hidden="true">
                {[1, 2, 3, 4, 5].map(star => (
                  <Star key={star} />
                ))}
              </span>
              Rated 5 stars on Google
            </a>
          </div>
        </div>
        <Image className="hero-photo" src="/assets/johnson-city.webp" alt="Downtown Johnson City, Tennessee, with Buffalo Mountain in the distance" width="2000" height="1124" priority />
      </section>

      <section className="wrap services" id="services" aria-labelledby="services-heading">
        <div className="section-heading">
          <h2 id="services-heading">How can we help?</h2>
        </div>
        <div className="service-list">
          <article>
            <svg className="service-icon" viewBox="0 0 56 56" aria-hidden="true">
              <path d="M30 48H7V5h25l10 10v9M32 5v10h10M14 20h18M14 27h11M14 34h7"/>
              <circle cx="36" cy="37" r="11"/><path d="m44 45 8 8"/>
              <path className="accent" d="m31 37 3.5 3.5 6-7"/>
            </svg>
            <h3 className="service-title"><Link href="/workflow-assessment/">Workflow assessment</Link></h3>
            <p>We sit down with you and review your workflows step by step to spot inefficiencies.</p>
          </article>
          <article>
            <svg className="service-icon" viewBox="0 0 56 56" aria-hidden="true">
              <path d="M4 6h18v13H4zM34 37h18v13H34zM22 12.5h21V27m-6-6 6 6 6-6M34 43.5H13V29m-6 6 6-6 6 6"/>
              <path className="accent" d="M9 12.5h8m22 31h8"/>
            </svg>
            <h3 className="service-title"><Link href="/process-automation/">Process automation</Link></h3>
            <p>We automate repetitive tasks that create bottlenecks in your workflow.</p>
          </article>
          <article>
            <svg className="service-icon" viewBox="0 0 56 56" aria-hidden="true">
              <path d="M11 11h34v34H11zM18 4v7m10-7v7m10-7v7M18 45v7m10-7v7m10-7v7M4 18h7m-7 10h7m-7 10h7m34-20h7m-7 10h7m-7 10h7"/>
              <path className="accent" d="m18 35 5.5-14h1L30 35m-9-5h6m9-9v14"/>
            </svg>
            <h3 className="service-title"><Link href="/ai-implementation/">AI implementation</Link></h3>
            <p>We use AI where necessary to improve existing processes.</p>
          </article>
          <article>
            <svg className="service-icon" viewBox="0 0 56 56" aria-hidden="true">
              <path d="M5 49h47M10 49V35h8v14m6 0V28h8v21m6 0V21h8v28"/>
              <path className="accent" d="m6 25 13-10 9 4L46 5m-11 0h11v11"/>
            </svg>
            <h3 className="service-title"><Link href="/business-reporting/"><abbr title="Financial Planning and Analysis" style={{ textDecoration: 'none' }}>FP&amp;A</abbr></Link></h3>
            <p>We can help with all things finance.</p>
          </article>
        </div>
      </section>

      <section className="wrap software-experience" aria-labelledby="software-heading">
        <h2 id="software-heading">Software we work with</h2>
        <div className="software-logos">
          <Image src="/assets/sap.png" alt="SAP" width="100" height="49" />
          <Image src="/assets/oracle.png" alt="Oracle" width="163" height="21" />
          <Image src="/assets/quickbooks.png" alt="QuickBooks" width="180" height="46" />
          <Image src="/assets/salesforce.png" alt="Salesforce" width="104" height="73" />
        </div>
      </section>

      <section className="wrap home-clients" aria-labelledby="clients-heading">
        <div className="section-heading">
          <h2 id="clients-heading">Our clients</h2>
          <Link className="text-link" href="/client-success/">View client stories <svg aria-hidden="true"><use href="#arrow"/></svg></Link>
        </div>
        <div className="client-gallery">
          {stories.filter(story => ['mckinney', 'koufax-137', 'hyperion-electric'].includes(story.id)).map(story => (
            <Link key={story.id} href={`/client-success/#${story.id}`}>
              <Image src={`/assets/${story.image}.webp`} alt="" width={600} height={400} />
              <h3>{story.title} <svg aria-hidden="true"><use href="#arrow"/></svg></h3>
              <p>{story.context}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
