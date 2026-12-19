import { pageMetadata } from '../seo';
import Image from 'next/image';
import Link from 'next/link';

export const metadata = pageMetadata('/process-automation/');

export default function Page() {
  return (
    <>
      <section className="page-intro with-photo">
        <div className="wrap">
          <p className="crumb"><Link href="/">Home</Link><span>/</span>Services<span>/</span>Process automation</p>
          <h1>Process automation</h1>
          <p>We connect the tools your team uses so a completed job can move straight into billing.</p>
        </div>
        <Image src="/assets/field-service.webp" alt="" width="1200" height="801" />
      </section>
      <section className="wrap industry-example">
        <div>
          <h2>From work order to invoice</h2>
          <p>When a technician closes a job, the billing system receives the approved hours and parts. The office reviews a draft invoice before sending it.</p>
          <Link className="text-link" href="/trades/">See a field service example <svg aria-hidden="true"><use href="#arrow"/></svg></Link>
        </div>
        <div>
          <h3>How we help</h3>
          <ol>
            <li><p>Define which job status starts the process.</p></li>
            <li><p>Flag missing prices and prevent duplicate drafts.</p></li>
            <li><p>Test exceptions and show staff how to pause the automation.</p></li>
          </ol>
        </div>
      </section>
    </>
  );
}
