import Image from 'next/image';
import Link from 'next/link';

export const metadata = { title: "Dental offices | Bishop Consulting" };

export default function Page() {
  return (
    <>
      <section className="page-intro with-photo">
        <div className="wrap">
          <p className="crumb"><Link href="/">Home</Link><span>/</span><Link href="/industries/">Industries</Link><span>/</span>Dental offices</p>
          <h1>Dental offices</h1>
          <p>Manage supply orders and equipment records without using patient data.</p>
        </div>
        <Image src="/assets/dental.webp" alt="Equipment in an empty dental treatment room" width="1440" height="960" />
      </section>

      <section className="wrap industry-example">
        <div>
          <h2>Avoid ordering the same supplies twice</h2>
          <p>An assistant notices the office is low on gloves. A colleague placed an order yesterday, but only she has the confirmation.</p>
          <div className="measure">
            <h3>What to measure</h3>
            <p>Duplicate purchases and rush orders per month.</p>
          </div>
        </div>
        <div>
          <h3>What we can set up</h3>
          <ol>
            <li>
              <h4>Create a shared supply list</h4>
              <p>List vendor codes, package sizes and the reorder levels your practice sets.</p>
            </li>
            <li>
              <h4>Check what is already on order</h4>
              <p>Show incoming deliveries next to current stock so the office manager can adjust quantities.</p>
            </li>
            <li>
              <h4>Record partial shipments</h4>
              <p>Keep missing items on the order until the supplier delivers them.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="wrap approach">
        <div>
          <h2>Other ways we can help</h2>
          <Link className="text-link" href="/accounts-payable/">Explore the invoice review project <svg aria-hidden="true"><use href="#arrow"/></svg></Link>
        </div>
        <div className="steps">
          <details>
            <summary>Coordinating equipment visits</summary>
            <p>Keep vendor contacts, service dates and open repairs together so staff can follow up on a delayed visit.</p>
          </details>
          <details>
            <summary>Reviewing supplier bills</summary>
            <p>Compare quantities received with quantities billed. The office manager can review a short shipment or a second invoice against the original order.</p>
          </details>
        </div>
      </section>
    </>
  );
}
