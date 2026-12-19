import { pageMetadata } from '../seo';
import Image from 'next/image';
import Link from 'next/link';

export const metadata = pageMetadata('/ai-implementation/');

export default function Page() {
  return (
    <>
      <section className="page-intro with-photo">
        <div className="wrap">
          <p className="crumb"><Link href="/">Home</Link><span>/</span>Services<span>/</span>AI implementation</p>
          <h1>AI implementation</h1>
          <p>We set up AI to help staff review requests, summarize information and draft replies.</p>
        </div>
        <Image src="/assets/consultation.webp" alt="" width="1920" height="1281" />
      </section>
      <section className="wrap industry-example">
        <div>
          <h2>What does the customer need?</h2>
          <p>An incoming email might include a job address but leave out the preferred date. A draft summary highlights the missing detail so the scheduler can ask for it.</p>
          <Link className="text-link" href="/manufacturing/#assistant">Explore a local AI assistant <svg aria-hidden="true"><use href="#arrow"/></svg></Link>
        </div>
        <div>
          <h3>How we help</h3>
          <ol>
            <li><p>Choose the information the assistant can use.</p></li>
            <li><p>Compare drafts against sample requests and known answers.</p></li>
            <li><p>Give staff a review step before anything goes to a customer.</p></li>
          </ol>
        </div>
      </section>
    </>
  );
}
