import Image from 'next/image';
import Link from 'next/link';

export const metadata = { title: "Restaurants & cafés | Bishop Consulting" };

export default function Page() {
  return (
    <>
      <section className="page-intro with-photo">
        <div className="wrap">
          <p className="crumb"><Link href="/">Home</Link><span>/</span><Link href="/industries/">Industries</Link><span>/</span>Restaurants &amp; cafés</p>
          <h1>Restaurants &amp; cafés</h1>
          <p>Keep phone, email and online orders in sync for the kitchen and front counter.</p>
        </div>
        <Image src="/assets/restaurant.webp" alt="A café counter and shelves under warm pendant lighting" width="1440" height="960" />
      </section>

      <section className="wrap industry-example">
        <div>
          <h2>One order for the whole kitchen</h2>
          <p>A customer changes a lunch order from 18 to 25 people and moves pickup half an hour earlier. The kitchen has already printed the prep list.</p>
          <div className="measure">
            <h3>What to measure</h3>
            <p>Orders that need a last-minute correction at pickup.</p>
          </div>
        </div>
        <div>
          <h3>What we can set up</h3>
          <ol>
            <li>
              <h4>Capture the order once</h4>
              <p>Record the menu, head count, pickup time and contact details on one shared order.</p>
            </li>
            <li>
              <h4>Check changes before confirming</h4>
              <p>The shift lead reviews changes with the kitchen before updating the prep list.</p>
            </li>
            <li>
              <h4>Prepare the handoff</h4>
              <p>Give the counter team the latest quantities and balance due to check at pickup.</p>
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
            <summary>Planning the next bakery run</summary>
            <p>Compare quantities made and sold on similar weekdays. Staff can adjust the next batch for special orders and downtown events.</p>
          </details>
          <details>
            <summary>Checking supplier prices</summary>
            <p>Compare recent invoice prices for coffee, milk and other staples using the same package size. Flag a change for the owner to verify.</p>
          </details>
        </div>
      </section>
    </>
  );
}
