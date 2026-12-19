import Image from 'next/image';
import Link from 'next/link';

export const metadata = { title: "Real estate & property management | Bishop Consulting" };

export default function Page() {
  return (
    <>
      <section className="page-intro with-photo">
        <div className="wrap">
          <p className="crumb"><Link href="/">Home</Link><span>/</span><Link href="/industries/">Industries</Link><span>/</span>Real estate</p>
          <h1>Real estate &amp; property management</h1>
          <p>Coordinate maintenance visits, listing details and updates for property owners.</p>
        </div>
        <Image src="/assets/real-estate.webp" alt="An agent reviewing details with a couple" width="1500" height="1000" />
      </section>

      <section className="wrap industry-example">
        <div>
          <h2>Getting a rental ready for the next tenant</h2>
          <p>A repair runs late. The cleaner needs a new time and the owner wants to know when the next tenant can move in.</p>
          <div className="measure">
            <h3>What to measure</h3>
            <p>Days between move-out and final inspection.</p>
          </div>
        </div>
        <div>
          <h3>What we can set up</h3>
          <ol>
            <li>
              <h4>Start from the move-out checklist</h4>
              <p>Turn inspection notes into tasks with a unit number, a due date and a person responsible.</p>
            </li>
            <li>
              <h4>Put visits in the right order</h4>
              <p>When a repair slips, highlight the cleaning and inspection visits that need to move.</p>
            </li>
            <li>
              <h4>Prepare an owner update</h4>
              <p>Draft an update with completed work, open items and the next visit for the manager to review.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="wrap approach">
        <div>
          <h2>Other ways we can help</h2>
          <Link className="text-link" href="/workflow-assessment/">Workflow assessment <svg aria-hidden="true"><use href="#arrow"/></svg></Link>
        </div>
        <div className="steps">
          <details>
            <summary>Comparing recent home sales</summary>
            <p>An agent selects comparable sales. We place the dates, prices and square footage into the agency’s worksheet and highlight any missing fields for review.</p>
          </details>
          <details>
            <summary>Tracking maintenance calls</summary>
            <p>Group repeat requests for the same unit and issue. Staff can check the existing work order before dispatching another contractor.</p>
          </details>
        </div>
      </section>
    </>
  );
}
