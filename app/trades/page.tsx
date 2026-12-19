import Image from 'next/image';
import Link from 'next/link';

export const metadata = { title: "Trades & field services | Bishop Consulting" };

export default function Page() {
  return (
    <>
      <section className="page-intro with-photo">
        <div className="wrap">
          <p className="crumb"><Link href="/">Home</Link><span>/</span><Link href="/industries/">Industries</Link><span>/</span>Trades &amp; field services</p>
          <h1>Trades &amp; field services</h1>
          <p>Connect estimates, scheduling and billing for electricians, plumbers and field crews.</p>
        </div>
        <Image src="/assets/field-service.webp" alt="An electrician working at a job site" width="1200" height="801" />
      </section>

      <section className="wrap industry-example">
        <div>
          <h2>Who still needs a call back?</h2>
          <p>By Friday, the office has a dozen estimates to check. Some customers have already booked a visit. Others are still deciding.</p>
          <div className="measure">
            <h3>What to measure</h3>
            <p>Estimates still awaiting a first follow-up after three business days.</p>
          </div>
        </div>
        <div>
          <h3>What we can set up</h3>
          <ol>
            <li>
              <h4>Build one list of open estimates</h4>
              <p>Match estimates to scheduled jobs and remove quotes that were accepted, declined or expired.</p>
            </li>
            <li>
              <h4>Prepare the next call</h4>
              <p>After three business days, give the office a reminder and a draft message for each open quote.</p>
            </li>
            <li>
              <h4>Hand the job to the crew</h4>
              <p>Stop reminders when the customer books and send the approved work and parts list to the crew.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="wrap approach">
        <div>
          <h2>Other ways we can help</h2>
          <Link className="text-link" href="/process-automation/">Process automation <svg aria-hidden="true"><use href="#arrow"/></svg></Link>
        </div>
        <div className="steps">
          <details>
            <summary>Preparing invoices from field notes</summary>
            <p>Use approved hours, materials and job notes to build a draft invoice. Missing parts prices go to the office before billing.</p>
          </details>
          <details>
            <summary>Planning service routes</summary>
            <p>Group unscheduled visits by area and promised date so a dispatcher can fit nearby work around existing bookings.</p>
          </details>
        </div>
      </section>
    </>
  );
}
