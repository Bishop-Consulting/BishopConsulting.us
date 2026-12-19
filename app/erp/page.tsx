import Image from 'next/image';
import Link from 'next/link';
import VendorMark from '../vendor-mark';
import styles from './erp.module.css';

export const metadata = {
  title: 'ERP Consulting | Bishop Consulting',
  description: 'ERP consulting for SAP, Oracle and Ellucian Banner, including SAP Joule, AI agent development, ABAP programming and Oracle agentic workflows.',
};

export default function Page() {
  return (
    <>
      <section className="page-intro with-photo">
        <div className="wrap">
          <p className="crumb"><Link href="/">Home</Link><span>/</span>Services<span>/</span>ERP</p>
          <h1>ERP consulting</h1>
          <p>Our consultants work with SAP, Oracle and Ellucian Banner. Our experience includes SAP application development and agentic workflows in SAP and Oracle.</p>
          <a href="#certifications" className={`text-link ${styles.link}`}>Consultant certifications <svg aria-hidden="true"><use href="#arrow"/></svg></a>
        </div>
        <Image src="/assets/plant.webp" alt="" width={1320} height={880} priority />
      </section>

      <section className={`wrap ${styles.agents}`}>
        <h2>Agentic development</h2>
        <div className={styles.platforms}>
          <div>
            <VendorMark size={58} alt="SAP Joule" fallback="/assets/joule-symbol.svg"
              src="https://www-us2.api.concursolutions.com/appcenter/api/v3/listings/67b5df44ff8d2ef07c7aba16/images/6811f464076bb80a670f9a69?lang=en-us&amp;v=1750245272690" />
            <div>
              <h3>SAP Joule</h3>
              <p>We work with Joule and develop AI agents for SAP applications.</p>
            </div>
          </div>
          <div>
            <Image src="/assets/oracle.png" alt="" width={128} height={17} />
            <div>
              <h3>Oracle workflows</h3>
              <p>We design agentic workflows within Oracle applications.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={`wrap ${styles.development}`}>
        <div>
          <Image src="/assets/sap.png" alt="" width={82} height={40} />
          <h2>SAP development</h2>
        </div>
        <dl>
          <div><dt>Programming</dt><dd>ABAP and SAP ABAP Cloud</dd></div>
          <div><dt>Data modeling</dt><dd>SAP HANA and SAP Core Data Services (CDS)</dd></div>
          <div><dt>Application development</dt><dd>SAP RAP and SAP Fiori elements</dd></div>
        </dl>
      </section>
    </>
  );
}
