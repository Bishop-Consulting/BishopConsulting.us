import Image from 'next/image';
import Link from 'next/link';

export const metadata = { title: "Professional services | Bishop Consulting" };

export default function Page() {
  return (
    <>
      <section className="page-intro with-photo">
        <div className="wrap">
          <p className="crumb"><Link href="/">Home</Link><span>/</span><Link href="/industries/">Industries</Link><span>/</span>Professional services</p>
          <h1>Professional services</h1>
          <p>Organize client requests and document collection for your practice.</p>
        </div>
        <Image src="/assets/office.webp" alt="Colleagues reviewing a laptop in an office" width="1400" height="934" />
      </section>

      <section className="wrap industry-example">
        <div>
          <h2>A shorter month-end checklist</h2>
          <p>Two bookkeepers are about to ask for the same bank statement. The client uploaded it yesterday, but nobody has reviewed it yet.</p>
          <div className="measure">
            <h3>What to measure</h3>
            <p>Duplicate requests and documents still missing at month-end.</p>
          </div>
        </div>
        <div>
          <h3>What we can set up</h3>
          <ol>
            <li>
              <h4>Set up a checklist for each client</h4>
              <p>List the documents due each month and assign one person to each request.</p>
            </li>
            <li>
              <h4>Separate missing from unreviewed</h4>
              <p>Move new uploads into a queue where staff can check the dates and document type.</p>
            </li>
            <li>
              <h4>Draft a single reminder</h4>
              <p>Give the bookkeeper a draft that lists only missing items and links to the upload page.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="wrap approach">
        <div>
          <h2>Other ways we can help</h2>
          <Link className="text-link" href="/ai-implementation/">AI implementation <svg aria-hidden="true"><use href="#arrow"/></svg></Link>
        </div>
        <div className="steps">
          <details>
            <summary>Assigning new inquiries</summary>
            <p>Route requests by service and location. If a request is ambiguous, the office manager can assign it before a reply goes out.</p>
          </details>
          <details>
            <summary>Turning meeting notes into tasks</summary>
            <p>Use AI to draft a list of actions, owners and due dates from approved notes. Staff review it before adding tasks to the client file.</p>
          </details>
        </div>
      </section>
    </>
  );
}
