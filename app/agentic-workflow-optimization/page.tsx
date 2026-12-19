import { QuoteButton } from '../consultation-modal';
import Link from 'next/link';
import { ArrowDown } from 'lucide-react';
import { AppShowcase } from './showcase';
import styles from './workflow.module.css';

export const metadata = {
  title: 'Agentic Workflow Optimization | Bishop Consulting',
  description: 'We build on your existing tools and workflows to automate repetitive tasks and give your team more time with clients.',
};

export default function Page() {
  return (
    <>
      <AppShowcase>
        <p className="crumb"><Link href="/">Home</Link><span>/</span>Services</p>
        <h1>Agentic Workflow Optimization</h1>
        <p className={styles.intro}>We use Zapier and n8n to automate routine work across your apps. The systems we implement can connect to more than 10,000 applications through Zapier.</p>
        <a className="button" href="#examples">Our approach <ArrowDown aria-hidden="true" /></a>
      </AppShowcase>
      <section id="examples" className={`wrap ${styles.approach}`} aria-labelledby="approach-heading">
        <h2 id="approach-heading">Less time on admin.<span>More time with clients.</span></h2>
        <div id="contact"><QuoteButton /></div>
      </section>
    </>
  );
}

