import { pageMetadata } from '../seo';
import Image from 'next/image';
import Link from 'next/link';

export const metadata = pageMetadata('/business-reporting/');

export default function Page() {
  return (
    <>
      <section className="page-intro with-photo">
        <div className="wrap">
          <p className="crumb"><Link href="/">Home</Link><span>/</span>Services<span>/</span>Business reporting</p>
          <h1>Business reporting</h1>
          <p>We combine invoices, job records and spreadsheets into reports your team can check against the original records.</p>
        </div>
        <Image src="/assets/review.webp" alt="" width="1320" height="880" />
      </section>
      <section className="wrap industry-example">
        <div>
          <h2>Which balances need attention?</h2>
          <p>A weekly report separates overdue invoices from upcoming payments. Staff can open the records behind each total before contacting a customer.</p>
          <Link className="text-link" href="/accounts-payable/">See an invoice dashboard <svg aria-hidden="true"><use href="#arrow"/></svg></Link>
        </div>
        <div>
          <h3>How we help</h3>
          <ol>
            <li><p>Agree on definitions and reporting dates.</p></li>
            <li><p>Reconcile totals against the original files.</p></li>
            <li><p>Set a refresh schedule and document each calculation.</p></li>
          </ol>
        </div>
      </section>
    </>
  );
}
