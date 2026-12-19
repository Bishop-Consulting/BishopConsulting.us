import Image from 'next/image';
import Link from 'next/link';

export const metadata = { title: "Industries we serve | Bishop Consulting" };

export default function Page() {
  return (
    <>
      <section className="page-intro">
        <div className="wrap">
          <p className="crumb"><Link href="/">Home</Link><span>/</span>Industries</p>
          <h1>Industries we serve</h1>
          <p>See how we can help with everyday tasks in your line of work.</p>
        </div>
      </section>
      <div className="wrap industry-list">
        <article>
          <Link href="/trades/">
            <Image src="/assets/field-service.webp" alt="" width="1200" height="801" loading="lazy" />
            <h2>Trades &amp; field services <svg aria-hidden="true"><use href="#arrow"/></svg></h2>
          </Link>
          <p>Follow up on open estimates and turn completed jobs into draft invoices.</p>
        </article>
        <article>
          <Link href="/restaurants/">
            <Image src="/assets/restaurant.webp" alt="" width="1440" height="960" loading="lazy" />
            <h2>Restaurants &amp; cafés <svg aria-hidden="true"><use href="#arrow"/></svg></h2>
          </Link>
          <p>Keep catering requests, head counts and pickup changes together.</p>
        </article>
        <article>
          <Link href="/retail/">
            <Image src="/assets/retail.webp" alt="" width="1440" height="960" loading="lazy" />
            <h2>Independent retail <svg aria-hidden="true"><use href="#arrow"/></svg></h2>
          </Link>
          <p>Spot low stock by size or color and keep special orders moving.</p>
        </article>
        <article>
          <Link href="/auto-repair/">
            <Image src="/assets/garage.webp" alt="" width="1440" height="960" loading="lazy" />
            <h2>Auto repair shops <svg aria-hidden="true"><use href="#arrow"/></svg></h2>
          </Link>
          <p>Track repair approvals, parts arrivals and promised pickup times.</p>
        </article>
        <article>
          <Link href="/real-estate/">
            <Image src="/assets/real-estate.webp" alt="" width="1500" height="1000" loading="lazy" />
            <h2>Real estate &amp; property management <svg aria-hidden="true"><use href="#arrow"/></svg></h2>
          </Link>
          <p>Prepare property comparisons and track maintenance requests from tenants.</p>
        </article>
        <article>
          <Link href="/professional-services/">
            <Image src="/assets/office.webp" alt="" width="1400" height="934" loading="lazy" />
            <h2>Professional services <svg aria-hidden="true"><use href="#arrow"/></svg></h2>
          </Link>
          <p>Route inquiries, collect missing records and prepare client updates.</p>
        </article>
        <article>
          <Link href="/dental-offices/">
            <Image src="/assets/dental.webp" alt="" width="1440" height="960" loading="lazy" />
            <h2>Dental offices <svg aria-hidden="true"><use href="#arrow"/></svg></h2>
          </Link>
          <p>Organize supply orders, equipment service and vendor paperwork.</p>
        </article>
        <article>
          <Link href="/manufacturers/">
            <Image src="/assets/workshop.webp" alt="" width="1440" height="960" loading="lazy" />
            <h2>Small manufacturers <svg aria-hidden="true"><use href="#arrow"/></svg></h2>
          </Link>
          <p>Compare quoted and actual job costs and investigate material price changes.</p>
        </article>
      </div>
    </>
  );
}
