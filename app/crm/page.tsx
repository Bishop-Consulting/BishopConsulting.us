import Image from 'next/image';
import Link from 'next/link';
import { CalendarDays, Mail, PanelsTopLeft, UsersRound } from 'lucide-react';
import { QuoteButton } from '../consultation-modal';
import styles from './crm.module.css';

export const metadata = {
  title: 'CRM integrations | Bishop Consulting',
  description: 'We build custom applications, AI agents, dashboards and automated workflows that connect to your existing CRM.',
};

export default function Page() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`wrap ${styles.intro}`}>
          <div>
            <p className="crumb"><Link href="/">Home</Link><span>/</span>Services<span>/</span>CRM</p>
            <h1>CRM integrations</h1>
            <p className={styles.summary}>We connect Salesforce or your existing CRM to the tools your team already uses, so you spend less time updating records and more time with clients.</p>
          </div>
          <div className={styles.network} role="img" aria-label="Salesforce connected to email, website forms, contacts and calendars">
            <svg viewBox="0 0 600 390" className={styles.orbits} aria-hidden="true">
              <circle cx="300" cy="195" r="116" />
              <circle cx="300" cy="195" r="156" />
              <circle cx="300" cy="195" r="205" />
              <ellipse cx="300" cy="195" rx="260" ry="147" transform="rotate(-18 300 195)" />
              <g>
                <circle cx="300" cy="39" r="5"/>
                <circle cx="300" cy="351" r="5"/>
                <circle cx="95" cy="195" r="5"/>
                <circle cx="505" cy="195" r="5"/>
              </g>
            </svg>
            <Image className={styles.cloud} src="/assets/salesforce.png" width={220} height={154} alt="" priority />
            <span className={styles.email}><Mail />Email</span>
            <span className={styles.forms}><PanelsTopLeft />Web forms</span>
            <span className={styles.contacts}><UsersRound />Contacts</span>
            <span className={styles.calendar}><CalendarDays />Calendar</span>
          </div>
        </div>
      </section>
      <section id="contact" className={`wrap ${styles.quote}`}>
        <h2>Want to build something?</h2>
        <QuoteButton />
      </section>
    </>
  );
}
