import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from './mls.module.css';

export const metadata = {
  title: 'MLS integrations | Bishop Consulting',
  description: 'We connect AI assistants to MLS data for property research, comparable sales and weekly seller updates. See how we connected clients to TVRMLS using MCP.',
};

export default function Page() {
  return (
    <>
      <section className="page-intro with-photo">
        <div className="wrap">
          <p className="crumb"><Link href="/">Home</Link><span>/</span>Services<span>/</span>MLS</p>
          <h1>MLS integrations</h1>
          <p>Ask your AI assistant to compare nearby homes, check price changes or draft a weekly seller update using current MLS data.</p>
          <Link className={`text-link ${styles.link}`} href="/client-success/#mckinney">See the McKinney project <ArrowRight aria-hidden="true" /></Link>
        </div>
        <Image className={styles.zillow} src="/assets/zillow.svg" alt="Zillow" width={2048} height={1152} priority />
      </section>

      <section className={`wrap ${styles.connection}`} aria-label="Connecting your MLS">
        <Image className={styles.logo} src="/assets/tvrmls.svg" alt="TVRMLS — Tennessee/Virginia Regional MLS" width={254} height={48} />
        <div>
          <p>We’ve helped real estate clients connect their AI assistants to TVRMLS through Flexmls using the Model Context Protocol (MCP).</p>
          <p>The assistant has read-only access to the listing data available through that connection. We can also connect to most other MLS platforms, depending on what your provider allows.</p>
        </div>
      </section>
    </>
  );
}
