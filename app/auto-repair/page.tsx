import Image from 'next/image';
import Link from 'next/link';

export const metadata = { title: "Auto repair shops | Bishop Consulting" };

export default function Page() {
  return (
    <>
      <section className="page-intro with-photo">
        <div className="wrap">
          <p className="crumb"><Link href="/">Home</Link><span>/</span><Link href="/industries/">Industries</Link><span>/</span>Auto repair shops</p>
          <h1>Auto repair shops</h1>
          <p>Track repairs waiting on parts or approval, from the first estimate to pickup.</p>
        </div>
        <Image src="/assets/garage.webp" alt="A mechanic inspecting a car in a service bay" width="1440" height="960" />
      </section>

      <section className="wrap industry-example">
        <div>
          <h2>Which repairs can start today?</h2>
          <p>Two parts shipments arrive before lunch. One repair still needs customer approval. Which car can the shop put on the lift?</p>
          <div className="measure">
            <h3>What to measure</h3>
            <p>Time from the last part arriving to the repair returning to the schedule.</p>
          </div>
        </div>
        <div>
          <h3>What we can set up</h3>
          <ol>
            <li>
              <h4>Connect parts to work orders</h4>
              <p>Match incoming parts to work orders and flag any that lack a job number.</p>
            </li>
            <li>
              <h4>Show what is holding up each job</h4>
              <p>Show the approved estimate, missing parts and promised pickup time together.</p>
            </li>
            <li>
              <h4>Update the schedule</h4>
              <p>When all parts and approvals are in, the repair appears on the dispatcher’s ready list.</p>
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
            <summary>Handing off work between shifts</summary>
            <p>Create a closing list of open repairs, customer call commitments and the next task for each vehicle.</p>
          </details>
          <details>
            <summary>Checking parts invoices</summary>
            <p>Match supplier invoice numbers and amounts to work orders. Show repeated charges to the bookkeeper for review before payment.</p>
          </details>
        </div>
      </section>
    </>
  );
}
