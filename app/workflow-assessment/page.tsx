import { pageMetadata } from '../seo';
import Image from 'next/image';
import Link from 'next/link';

export const metadata = pageMetadata('/workflow-assessment/');

export default function Page() {
  return (
    <>
      <section className="page-intro with-photo">
        <div className="wrap">
          <p className="crumb"><Link href="/">Home</Link><span>/</span>Services<span>/</span>Workflow assessment</p>
          <h1>Workflow assessment</h1>
          <p>We follow a recent job from first call to payment and identify where work slows down.</p>
        </div>
        <Image src="/assets/consultation.webp" alt="" width="1920" height="1281" />
      </section>
      <section className="wrap industry-example">
        <div>
          <h2>Why does billing wait until Friday?</h2>
          <p>Completed work orders may sit in a shared inbox while the office looks for missing parts prices. We trace the delay and test a change with the people doing the work.</p>
          <Link className="text-link" href="/client-success/">Explore client stories <svg aria-hidden="true"><use href="#arrow"/></svg></Link>
        </div>
        <div>
          <h3>How we help</h3>
          <ol>
            <li><p>Map the steps, tools and people involved.</p></li>
            <li><p>Measure time spent waiting, retyping and correcting details.</p></li>
            <li><p>Rank changes by estimated time saved and effort required.</p></li>
          </ol>
        </div>
      </section>
    </>
  );
}
