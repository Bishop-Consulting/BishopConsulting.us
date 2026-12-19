import { pageMetadata } from '../seo';
import Image from 'next/image';
import Link from 'next/link';
import Invoices from './Invoices';

export const metadata = pageMetadata('/accounts-payable/');

export default function Page() {
  return (
    <>
      <section className="page-intro">
        <div className="wrap">
          <p className="crumb"><Link href="/">Home</Link><span>/</span>Accounts payable</p>
          <h1>Reviewing unpaid invoices</h1>
          <p>This SAP accounts payable demonstration shows what’s overdue, what’s due next and which invoices need a second look.</p>
        </div>
      </section>
      <article className="wrap project">
        <section className="project-lead">
          <div>
            <h2>One invoice, two entries</h2>
            <p>In a set of eight sample records, a $500 invoice from Pine Logistics appears twice. Both entries have the same invoice number, vendor, date, amount and currency.</p>
            <p>The dashboard flags the pair for a person to check against the original bill. Both entries remain in the open balance until someone resolves the match.</p>
            <a className="text-link" href="#invoices">Inspect the sample records <svg aria-hidden="true"><use href="#arrow"/></svg></a>
          </div>
          <figure>
            <a href="/assets/invoice-list.png" target="_blank" rel="noopener"><Image src="/assets/invoice-list.png" width="1856" height="529" alt="Enlarge the original SAPUI5 invoice list showing two entries for PL-3010" /></a>
            <figcaption>Original SAPUI5 invoice list · <a href="/assets/invoice-list.png" target="_blank" rel="noopener">Open full size</a></figcaption>
          </figure>
        </section>
        <section className="sample" id="invoices">
          <h2>Explore the invoices</h2>
          <p>This interactive example uses the project’s eight mock invoices. Filter the records to see how each balance is calculated. Due dates are relative to the sample review date.</p>
          <Invoices />
        </section>
        <section className="project-note">
          <h2>How the dashboard works</h2>
          <p>The ABAP project defines a vendor invoice table and loads sample records. A separate SAPUI5 dashboard uses mock invoices to demonstrate the review process. It groups open balances by days overdue and upcoming payments by due date. A reviewer can then check the underlying vendor records.</p>
        </section>
        <div className="project-end">
          <Link href="/">Home</Link>
          <Link className="text-link" href="/manufacturing/">Forecasting production costs <svg aria-hidden="true"><use href="#arrow"/></svg></Link>
        </div>
      </article>
    </>
  );
}
