import Image from 'next/image';
import Link from 'next/link';

export const metadata = { title: "Small manufacturers | Bishop Consulting" };

export default function Page() {
  return (
    <>
      <section className="page-intro with-photo">
        <div className="wrap">
          <p className="crumb"><Link href="/">Home</Link><span>/</span><Link href="/industries/">Industries</Link><span>/</span>Small manufacturers</p>
          <h1>Small manufacturers</h1>
          <p>Compare quotes with actual costs for a machine shop or small production team.</p>
        </div>
        <Image src="/assets/workshop.webp" alt="A machinist working in a fabrication shop" width="1440" height="960" />
      </section>

      <section className="wrap industry-example">
        <div>
          <h2>Check the margin on a repeat order</h2>
          <p>A customer wants another run of a part. The last job cost more than expected. Did material prices rise, or did setup take longer?</p>
          <div className="measure">
            <h3>What to measure</h3>
            <p>The gap between estimated and actual cost per finished part.</p>
          </div>
        </div>
        <div>
          <h3>What we can set up</h3>
          <ol>
            <li>
              <h4>Match records by job number</h4>
              <p>Bring the estimate, materials, labor hours and finished quantities together by job.</p>
            </li>
            <li>
              <h4>Compare like quantities</h4>
              <p>Compare cost per finished part and separate price changes from extra material or labor.</p>
            </li>
            <li>
              <h4>Prepare the next estimate</h4>
              <p>Show the estimator the last job’s setup time alongside current supplier prices.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="wrap approach">
        <div>
          <h2>Other ways we can help</h2>
          <Link className="text-link" href="/manufacturing/">Explore the manufacturing project <svg aria-hidden="true"><use href="#arrow"/></svg></Link>
        </div>
        <div className="steps">
          <details>
            <summary>Watching material prices</summary>
            <p>Group purchase lines by material and unit of measure. Flag unusual changes so the buyer can check for a new price or a different package size.</p>
          </details>
          <details>
            <summary>Reviewing production costs</summary>
            <p>Compare material, labor and overhead with the budget for the actual output. Start with the largest differences and trace them to individual job records.</p>
          </details>
        </div>
      </section>
    </>
  );
}
