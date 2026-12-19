import { pageMetadata } from '../seo';
import Image from 'next/image';
import Link from 'next/link';
import Forecast from './Forecast';

export const metadata = pageMetadata('/manufacturing/');

export default function Page() {
  return (
    <>
      <section className="page-intro">
        <div className="wrap">
          <p className="crumb"><Link href="/">Home</Link><span>/</span>Manufacturing</p>
          <h1>Forecasting production costs</h1>
          <p>This reporting system uses three years of simulated production and accounting records from a fictional chemical manufacturer.</p>
        </div>
      </section>
      <article className="wrap project">
        <section className="project-lead">
          <div>
            <h2>Where did the extra cost come from?</h2>
            <p>In July 2024, one production department spent $138,458.28 against a budget of $119,196.11. Managers could see the overrun. They still needed to know how much came from materials, labor and overhead.</p>
            <p>An Excel budget model combines inventory and accounting records. A Power BI report breaks down the difference by product and department.</p>
            <a className="text-link" href="#forecast">Compare forecasts <svg aria-hidden="true"><use href="#arrow"/></svg></a>
          </div>
          <figure>
            <a href="/assets/production.png" target="_blank" rel="noopener"><Image src="/assets/production.png" width="1227" height="917" alt="Enlarge the Power BI report with production cost, yield, margin and forecast charts" /></a>
            <figcaption>Power BI report for 2023–2025 · <a target="_blank" rel="noopener" href="/assets/production.png">Open full size</a></figcaption>
          </figure>
        </section>
        <section className="sample" id="forecast">
          <h2>Which forecast was closest?</h2>
          <p>The team tested three methods on 690 historical predictions using only the records available at each forecast date. Select a measure to compare forecast errors over 30, 60 and 90 days.</p>
          <Forecast />
        <details>
            <summary>How the comparison works</summary>
            <p>Weighted absolute percentage error (WAPE) divides the sum of absolute forecast errors by the sum of absolute actual values. The recent-period method uses the preceding 30, 60 or 90 days. The seasonal method uses the corresponding period 52 weeks earlier. XGBoost learns adjustments from historical patterns.</p>
          </details>
        </section>
        <section id="assistant" className="project-lead">
          <div>
            <h2>Why was July over budget?</h2>
            <p>The Linden Financial Assistant runs locally. A language model interprets the question, then Python calculates the answer and lists the source files.</p>
            <p>In the July example, material costs accounted for $16,767.78 of the $19,262.17 overrun. That gives the manager a place to start the review.</p>
          </div>
          <figure>
            <a href="/assets/assistant.png" target="_blank" rel="noopener"><Image src="/assets/assistant.png" alt="Assistant response showing the July 2024 variance and the files used in the calculation" width="1160" height="458" loading="lazy" /></a>
            <figcaption>Local assistant output · <a href="/assets/assistant.png" target="_blank" rel="noopener">Open full size</a></figcaption>
          </figure>
        </section>
        <div className="project-end">
          <Link href="/">Home</Link>
          <Link className="text-link" href="/accounts-payable/">Reviewing unpaid invoices <svg aria-hidden="true"><use href="#arrow"/></svg></Link>
        </div>
      </article>
    </>
  );
}
