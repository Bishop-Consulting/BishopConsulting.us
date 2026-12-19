import Image from 'next/image';
import Link from 'next/link';

export const metadata = { title: "Independent retail | Bishop Consulting" };

export default function Page() {
  return (
    <>
      <section className="page-intro with-photo">
        <div className="wrap">
          <p className="crumb"><Link href="/">Home</Link><span>/</span><Link href="/industries/">Industries</Link><span>/</span>Independent retail</p>
          <h1>Independent retail</h1>
          <p>Use sales records to decide what to reorder and which customers need a call.</p>
        </div>
        <Image src="/assets/retail.webp" alt="A shopper comparing garments on a clothing rack" width="1440" height="960" />
      </section>

      <section className="wrap industry-example">
        <div>
          <h2>Restock the sizes people buy</h2>
          <p>An outfitter has twelve pairs of a popular hiking shoe left, but none in the sizes customers asked for this week.</p>
          <div className="measure">
            <h3>What to measure</h3>
            <p>How often a customer asks for a size that’s out of stock.</p>
          </div>
        </div>
        <div>
          <h3>What we can set up</h3>
          <ol>
            <li>
              <h4>Track each size and color</h4>
              <p>Match sales to inventory by product code, size and color.</p>
            </li>
            <li>
              <h4>Check incoming stock</h4>
              <p>Calculate suggested quantities using recent sales, open orders and customer holds.</p>
            </li>
            <li>
              <h4>Follow up on special orders</h4>
              <p>When a shipment arrives, show staff who is waiting and prepare pickup notices.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="wrap approach">
        <div>
          <h2>Other ways we can help</h2>
          <Link className="text-link" href="/business-reporting/">Business reporting <svg aria-hidden="true"><use href="#arrow"/></svg></Link>
        </div>
        <div className="steps">
          <details>
            <summary>Reconciling online and in-store sales</summary>
            <p>Compare daily transactions across both channels and flag unmatched returns or pickup orders before updating the stock count.</p>
          </details>
          <details>
            <summary>Identifying slow sellers</summary>
            <p>Group items by the last sale date and the value still on the shelf so a buyer can choose what to reorder, display or mark down.</p>
          </details>
        </div>
      </section>
    </>
  );
}
